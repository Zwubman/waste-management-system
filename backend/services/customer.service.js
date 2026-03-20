const conn = require("../config/db.config");

// Get customer profile
async function getProfile(userId) {
  const users = await conn.query(
    "SELECT email FROM users WHERE user_id = ?",
    [userId]
  );

  if (!users || users.length === 0) {
    const err = new Error("User not found");
    err.statusCode = 404;
    throw err;
  }

  const user = users[0];

  const citizenRows = await conn.query(
    `SELECT 
        c.citizen_id,
        c.first_name,
        c.last_name,
        k.name as kebele_name,
        k.last_collection_date
     FROM citizens c
     JOIN kebeles k ON c.kebele_id = k.kebele_id
     WHERE c.user_id = ?
     LIMIT 1`,
    [userId]
  );

  const citizen = citizenRows[0] || {};

  return {
    full_name: `${citizen.first_name || ''} ${citizen.last_name || ''}`.trim() || user.email,
    kebele_name: citizen.kebele_name || null,
    last_collection_date: citizen.last_collection_date || null,
  };
}

// Send customer request
async function sendRequest(userId, data) {
  const { request_type, message } = data;

  // First check if user exists
  const users = await conn.query(
    "SELECT user_id, email FROM users WHERE user_id = ? LIMIT 1",
    [userId]
  );

  if (!users || users.length === 0) {
    const err = new Error(
      "Invalid token or user no longer exists. Please log in again."
    );
    err.statusCode = 401;
    throw err;
  }

  if (!request_type) {
    const err = new Error("Request type is required");
    err.statusCode = 400;
    throw err;
  }

  // Get citizen info to find their kebele_id
  const citizenRows = await conn.query(
    "SELECT citizen_id, kebele_id FROM citizens WHERE user_id = ? LIMIT 1",
    [userId]
  );

  if (!citizenRows || citizenRows.length === 0) {
    // Create a citizen record if it doesn't exist
    const kebeleRows = await conn.query(
      "SELECT kebele_id FROM kebeles LIMIT 1"
    );
    
    if (!kebeleRows || kebeleRows.length === 0) {
      const err = new Error("No kebeles available in the system. Please contact administrator.");
      err.statusCode = 500;
      throw err;
    }
    
    const defaultKebeleId = kebeleRows[0].kebele_id;
    
    // Create citizen record
    const insertResult = await conn.query(
      "INSERT INTO citizens (user_id, kebele_id, first_name, last_name) VALUES (?, ?, ?, ?)",
      [userId, defaultKebeleId, users[0].email.split('@')[0], 'User']
    );
    
    const citizenId = insertResult.insertId;
    
    const result = await conn.query(
      `INSERT INTO collection_requests
       (citizen_id, kebele_id, request, status)
       VALUES (?, ?, ?, 'ACTIVE')`,
      [citizenId, defaultKebeleId, message || request_type]
    );

    return {
      request_id: result.insertId,
    };
  }

  const citizenId = citizenRows[0].citizen_id;
  const kebeleId = citizenRows[0].kebele_id;

  const result = await conn.query(
    `INSERT INTO collection_requests
     (citizen_id, kebele_id, request, status)
     VALUES (?, ?, ?, 'ACTIVE')`,
    [citizenId, kebeleId, message || request_type]
  );

  return {
    request_id: result.insertId,
  };
}

// Get customer waste requests
async function getWasteRequests(user) {
  const { id: userId, role } = user;

  const [users] = await conn.query(
    "SELECT user_id FROM users WHERE user_id = ? LIMIT 1",
    [userId]
  );

  if (!users.length) {
    const err = new Error(
      "Invalid token or user no longer exists. Please log in again."
    );
    err.statusCode = 401;
    throw err;
  }

  let query = `
    SELECT 
      cr.request_id,
      cr.request,
      cr.status,
      cr.created_at,
      k.name AS kebele_name
    FROM collection_requests cr
    LEFT JOIN kebeles k ON cr.kebele_id = k.kebele_id
  `;

  const params = [];
  if (role !== "CITY_ADMIN") {
    // For citizens, get their requests via citizen_id
    query += " JOIN citizens c ON cr.citizen_id = c.citizen_id WHERE c.user_id = ?";
    params.push(userId);
  }

  query += " ORDER BY cr.created_at DESC";

  const [rows] = await conn.query(query, params);
  return rows;
}

// Edit customer profile
async function editProfile(userId, data) {
  const { first_name, last_name, phone_number } = data;

  const users = await conn.query(
    "SELECT user_id FROM users WHERE user_id = ? LIMIT 1",
    [userId]
  );

  if (!users || users.length === 0) {
    const err = new Error(
      "Invalid token or user no longer exists. Please log in again."
    );
    err.statusCode = 401;
    throw err;
  }

  // Update user phone number
  await conn.query(
    "UPDATE users SET phone_number = ? WHERE user_id = ?",
    [phone_number || null, userId]
  );

  // Update citizen name if provided
  if (first_name || last_name) {
    await conn.query(
      "UPDATE citizens SET first_name = ?, last_name = ? WHERE user_id = ?",
      [first_name || null, last_name || null, userId]
    );
  }
}

module.exports = {
  getProfile,
  sendRequest,
  getWasteRequests,
  editProfile,
};
