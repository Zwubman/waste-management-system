const conn = require("../config/db.config");
const bcrypt = require("bcrypt");
// the backend service function to create an association along with its leader
async function createAssociationWithLeader(data) {
  const {
    sub_city_id,
    name,
    truck_count,
    worker_count,
    leader_first_name,
    leader_last_name,
    email,
    password,
    phone_number,
  } = data;

  // 1. Create the User first
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  //   use a transaction to ensure a data integrity
  const transaction = await conn.getTransactionConnection();
  try {
    const [userResult] = await transaction.query(
      "INSERT INTO users (role, email, password_hash, phone_number) VALUES (?, ?, ?, ?)",
      ["ASSOCIATION_LEADER", email, hashedPassword, phone_number],
    );
    console.log(userResult);
    const userId = userResult.insertId;
    console.log(userResult);
    // 2. Create the Association
    const [assocResult] = await transaction.query(
      "INSERT INTO associations (sub_city_id, name, truck_count, worker_count) VALUES (?, ?, ?, ?)",
      [sub_city_id, name, truck_count, worker_count],
    );
    const associationId = assocResult.insertId;

    // 3. Link them in association_leaders table
    await transaction.query(
      "INSERT INTO association_leaders (user_id, association_id, first_name, last_name) VALUES (?, ?, ?, ?)",
      [userId, associationId, leader_first_name, leader_last_name],
    );
    await transaction.commit(); // All good: save changes
    transaction.release();
    return { associationId, userId };
  } catch (err) {
    await transaction.rollback();
    throw err;
  }
}
// the service function to get the list of associations in a given sub-city
async function getAssociationsList(sub_city_id) {
  const query = `
    SELECT 
      a.association_id, 
      a.name as association_name, 
      a.truck_count, 
      a.worker_count,
      al.first_name as leader_first_name, 
      al.last_name as leader_last_name,
      u.email as leader_email,
      u.phone_number as leader_phone
    FROM associations a
    LEFT JOIN association_leaders al ON a.association_id = al.association_id
    LEFT JOIN users u ON al.user_id = u.user_id
    WHERE a.sub_city_id = ?
    ORDER BY a.name ASC
  `;

  // Use your standard pool query from db.config
  const rows = await conn.query(query, [sub_city_id]);
  return rows;
}

// Get association profile
async function getProfile(userId) {
  // 1. Validate user exists
  const [users] = await conn.query(
    "SELECT user_id FROM users WHERE user_id = ? LIMIT 1",
    [userId],
  );

  if (!users.length) {
    const err = new Error("User not found");
    err.statusCode = 404;
    throw err;
  }

  // 2. Get association info
  const [associations] = await conn.query(
    `SELECT a.association_id, a.name
     FROM association_leaders al
     JOIN associations a ON al.association_id = a.association_id
     WHERE al.user_id = ?
     LIMIT 1`,
    [userId],
  );

  if (!associations.length) {
    return {
      association_name: null,
      assigned_kebeles: [],
      tasks_today: 0,
      message:
        "No association found for this account. Please contact an administrator.",
    };
  }

  const association = associations[0];

  // 3. Assigned kebeles (new schema → empty)
  const assignedKebeles = [];

  // 4. Count today's tasks
  const [taskRows] = await conn.query(
    `SELECT COUNT(*) AS count
     FROM collection_tasks ct
     WHERE ct.association_id = ?
     AND DATE(ct.created_at) = CURDATE()
     AND ct.status IN ('PENDING','ASSIGNED','ACCEPTED','IN_PROGRESS')`,
    [association.association_id],
  );

  return {
    association_name: association.name,
    assigned_kebeles: assignedKebeles,
    tasks_today: taskRows[0]?.count || 0,
  };
}

// Send notification
async function sendNotification(userId, data) {
  const { title, message, target_audience, kebele_id } = data;

  if (!title || !message) {
    const err = new Error("Title and message are required");
    err.statusCode = 400;
    throw err;
  }

  // 1. Validate user + role
  const [users] = await conn.query(
    "SELECT user_id, role FROM users WHERE user_id = ?",
    [userId],
  );

  if (!users.length) {
    const err = new Error("User not found");
    err.statusCode = 404;
    throw err;
  }

  if (users[0].role !== "ASSOCIATION_LEADER") {
    const err = new Error("Only association leaders can send notifications");
    err.statusCode = 403;
    throw err;
  }

  // 2. Get association id
  const [associations] = await conn.query(
    "SELECT association_id FROM association_leaders WHERE user_id = ? LIMIT 1",
    [userId],
  );

  if (!associations.length) {
    const err = new Error(
      "Association not found for this user. Please contact administrator.",
    );
    err.statusCode = 404;
    throw err;
  }

  const associationId = associations[0].association_id;

  // 3. Insert notification
  const [result] = await conn.query(
    `INSERT INTO notifications
     (association_id, title, message, target_audience, kebele_id)
     VALUES (?, ?, ?, ?, ?)`,
    [
      associationId,
      title,
      message,
      target_audience || "ALL",
      kebele_id || null,
    ],
  );

  return {
    notification_id: result.insertId,
  };
}

module.exports = {
  getProfile,
  sendNotification,
  createAssociationWithLeader,
  getAssociationsList,
};
