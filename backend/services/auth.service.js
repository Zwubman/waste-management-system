const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const conn = require("../config/db.config");
const sendEmail = require("../utils/sendEmail");

const ALLOWED_ROLES = [
  "CITIZEN",
  "SUB_CITY_ADMIN",
  "CITY_ADMIN",
  "ASSOCIATION_LEADER",
];

// Register
async function register(data) {
  const { first_name, last_name, email, password, role, phone_number, kebele_id } = data;
  const normalizedRole = role ? role.trim() : "";
  const normalizedEmail = email ? email.trim().toLowerCase() : "";

  console.log("Registration attempt:", { first_name, last_name, email: normalizedEmail, role: normalizedRole, phone_number, kebele_id });

  if (!ALLOWED_ROLES.includes(normalizedRole)) {
    const err = new Error(
      "Invalid role. Allowed roles are CITIZEN, SUB_CITY_ADMIN, CITY_ADMIN, ASSOCIATION_LEADER."
    );
    err.statusCode = 400;
    throw err;
  }

  if (normalizedRole === 'CITIZEN' && !kebele_id) {
    const err = new Error("Kebele selection is required for citizen registration.");
    err.statusCode = 400;
    throw err;
  }

  const hashed = await bcrypt.hash(password, 10);

  try {
    // Insert user without name field
    const userResult = await conn.query(
      `INSERT INTO users
       (email, password_hash, role, phone_number)
       VALUES (?, ?, ?, ?)`,
      [normalizedEmail, hashed, normalizedRole, phone_number || null]
    );
    
    const userId = userResult.insertId;
    console.log("User registered successfully with ID:", userId);

    // If citizen, create citizen record
    if (normalizedRole === 'CITIZEN') {
      await conn.query(
        `INSERT INTO citizens
         (user_id, kebele_id, first_name, last_name)
         VALUES (?, ?, ?, ?)`,
        [userId, kebele_id, first_name, last_name]
      );
      console.log("Citizen record created successfully for user ID:", userId);
    }

    return {
      message: "Registration successful. You can now log in.",
    };
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      err.message = "Email already registered";
      err.statusCode = 409;
    }
    throw err;
  }
}

// Login
async function login({ email, password }) {
  const normalizedEmail = email ? email.trim().toLowerCase() : "";
  console.log("Login attempt for email:", normalizedEmail);
  
  let rows;
  try {
    if (normalizedEmail) {
      // Include sub_city_id for sub-city admins, association_id for association leaders, and citizen info for name
      rows = await conn.query(`
        SELECT u.*, sa.sub_city_id, al.association_id, c.first_name, c.last_name
        FROM users u 
        LEFT JOIN subcity_admins sa ON u.user_id = sa.user_id 
        LEFT JOIN association_leaders al ON u.user_id = al.user_id
        LEFT JOIN citizens c ON u.user_id = c.user_id
        WHERE LOWER(u.email) = ?
      `, [normalizedEmail]);
    } else {
      rows = [];
    }
    console.log("Raw query result:", rows);
  } catch (error) {
    console.error("Database query error:", error);
    throw Object.assign(new Error("Database error during login"), { statusCode: 500 });
  }
  
  console.log("Found users:", rows ? rows.length : 'undefined');

  if (!rows || rows.length === 0) {
    // Let's also check all users to see what's in the database
    try {
      const allUsers = await conn.query("SELECT user_id, email, role FROM users LIMIT 10");
      console.log("All users in database:", allUsers);
    } catch (error) {
      console.error("Error fetching all users:", error);
    }
    throw Object.assign(new Error("User not found"), { statusCode: 404 });
  }

  const user = rows[0];
  
  // Create name from citizens table or fallback to email
  const userName = user.role === 'CITIZEN' 
    ? `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.email
    : user.email;
  
  console.log("User found:", { id: user.user_id, email: user.email, role: user.role, sub_city_id: user.sub_city_id, association_id: user.association_id, name: userName });

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid)
    throw Object.assign(new Error("Invalid password"), { statusCode: 401 });

  // Prepare token payload
  const tokenPayload = { 
    id: user.user_id, 
    role: user.role 
  };
  
  // Add sub_city_id to token if user is a sub-city admin
  if (user.role === 'SUB_CITY_ADMIN' && user.sub_city_id) {
    tokenPayload.sub_city_id = user.sub_city_id;
  }

  // Add association_id to token if user is an association leader
  if (user.role === 'ASSOCIATION_LEADER' && user.association_id) {
    tokenPayload.association_id = user.association_id;
  }

  const token = jwt.sign(
    tokenPayload,
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  // Prepare user data for response
  const userData = { 
    id: user.user_id, 
    role: user.role, 
    name: userName,
    email: user.email,
    sub_city_id: user.sub_city_id,
    association_id: user.association_id
  };

  return { token, user: userData };
}

// Forgot password
async function forgotPassword({ email }) {
  const [rows] = await conn.query("SELECT * FROM users WHERE email=?", [email]);

  if (!rows.length)
    return {
      message: "If that email is registered, a reset link has been sent.",
    };

  const user = rows[0];
  if (!user.is_verified)
    throw Object.assign(
      new Error("Please verify your email before resetting password"),
      { statusCode: 400 }
    );

  const token = crypto.randomBytes(32).toString("hex");
  const expiry = new Date(Date.now() + 60 * 60 * 1000);

  await conn.query(
    "UPDATE users SET reset_token=?, reset_expires=? WHERE user_id=?",
    [token, expiry, user.user_id]
  );

  const link = `${process.env.FRONTEND_URL}/reset-password?token=${token}&email=${email}`;

  try {
    await sendEmail(
      email,
      "DWMS Password Reset",
      `Reset your password using this link:\n${link}`
    );
  } catch {}

  return {
    message: "If that email is registered, a reset link has been sent.",
  };
}

// Reset password
async function resetPassword({ email, token, newPassword }) {
  const [rows] = await conn.query("SELECT * FROM users WHERE email=?", [email]);

  if (!rows.length)
    throw Object.assign(new Error("Invalid or expired reset token"), {
      statusCode: 400,
    });

  const user = rows[0];

  if (
    user.reset_token !== token ||
    new Date() > new Date(user.reset_expires)
  ) {
    throw Object.assign(new Error("Invalid or expired reset token"), {
      statusCode: 400,
    });
  }

  const hashed = await bcrypt.hash(newPassword, 10);

  await conn.query(
    "UPDATE users SET password_hash=?, reset_token=NULL, reset_expires=NULL WHERE user_id=?",
    [hashed, user.user_id]
  );

  return { message: "Password reset successful. You can now log in." };
}

module.exports = {
  register,
  login,
  forgotPassword,
  resetPassword,
};
