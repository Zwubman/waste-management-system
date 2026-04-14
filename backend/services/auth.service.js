const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const ALLOWED_ROLES = ["CITIZEN", "SUB_CITY_ADMIN", "CITY_ADMIN", "ASSOCIATION_LEADER"];

// --- Register Logic ---
async function register(data) {
  const { first_name, last_name, email, password, role, phone_number, kebele_id } = data;
  
  const normalizedRole = role ? role.trim() : "CITIZEN";
  const normalizedEmail = email ? email.trim().toLowerCase() : "";

  if (!ALLOWED_ROLES.includes(normalizedRole)) {
    throw Object.assign(new Error("Invalid role."), { statusCode: 400 });
  }

  if (normalizedRole === 'CITIZEN' && !kebele_id) {
    throw Object.assign(new Error("Kebele ID is required for Citizens."), { statusCode: 400 });
  }

  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    throw Object.assign(new Error("Email already registered"), { statusCode: 409 });
  }

  const hashed = await bcrypt.hash(password, 10);

  const newUser = new User({
    first_name,
    last_name,
    email: normalizedEmail,
    password_hash: hashed,
    role: normalizedRole,
    phone_number,
    kebele_id: normalizedRole === 'CITIZEN' ? kebele_id : null
  });

  await newUser.save();
  return { success: true, message: "Registration successful." };
}

// --- Login Logic (የተስተካከለ) ---
async function login(userData) {
  const { email, password } = userData;

  if (!email || typeof email !== 'string') {
    throw Object.assign(new Error("Email is required"), { statusCode: 400 });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });

  if (!user) throw Object.assign(new Error("User not found"), { statusCode: 404 });

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) throw Object.assign(new Error("Invalid password"), { statusCode: 401 });

  const token = jwt.sign(
    { id: user._id, role: user.role }, 
    process.env.JWT_SECRET, 
    { expiresIn: "1d" }
  );

  return {
    success: true,
    token,
    user: {
      id: user._id,
      role: user.role,
      name: `${user.first_name} ${user.last_name}`,
      email: user.email,
      kebele_id: user.kebele_id
    }
  };
}

module.exports = { register, login };