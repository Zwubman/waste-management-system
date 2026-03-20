const conn = require("../config/db.config");

// Get pending Association leaders
async function getPendingAssociationLeaders() {
  const query = `
    SELECT 
      u.user_id,
      u.name,
      u.email,
      u.role,
      u.is_verified,
      u.created_at,
      a.association_id,
      a.name AS association_name
    FROM users u
    LEFT JOIN association_leaders al ON u.user_id = al.user_id
    LEFT JOIN associations a ON al.association_id = a.association_id
    WHERE u.role = 'ASSOCIATION_LEADER'
    AND al.user_id IS NULL
    ORDER BY u.created_at DESC
  `;

  const rows = await conn.query(query);
  return rows;
}

// Approve Association leader
async function approveAssociationLeader(data) {
  const { leader_id, association_name, sub_city_id } = data;

  if (!leader_id) {
    throw new Error("leader_id is required");
  }

  const transaction = await conn.getTransactionConnection();

  try {
    // Check leader
    const [leaders] = await transaction.query(
      "SELECT user_id, name, role FROM users WHERE user_id = ?",
      [leader_id]
    );

    if (!leaders.length) {
      throw new Error("Association leader not found");
    }

    if (leaders[0].role !== "ASSOCIATION_LEADER") {
      throw new Error("User is not an Association leader");
    }

    // Check existing link
    const [existing] = await transaction.query(
      "SELECT association_id FROM association_leaders WHERE user_id = ? LIMIT 1",
      [leader_id]
    );

    if (existing.length) {
      await transaction.commit();
      transaction.release();
      return {
        leader_id,
        association_id: existing[0].association_id,
        message: "Leader already linked",
      };
    }

    if (!association_name) {
      throw new Error("association_name is required");
    }

    // Create association
    const [assocResult] = await transaction.query(
      "INSERT INTO associations (name, sub_city_id) VALUES (?, ?)",
      [association_name, sub_city_id || null]
    );

    const associationId = assocResult.insertId;

    // Split name
    const [firstNameRaw, ...lastNameParts] = String(leaders[0].name || "")
      .trim()
      .split(" ");

    const firstName = firstNameRaw || "Leader";
    const lastName = lastNameParts.join(" ") || "";

    // Link leader
    await transaction.query(
      `INSERT INTO association_leaders 
       (user_id, association_id, first_name, last_name)
       VALUES (?, ?, ?, ?)`,
      [leader_id, associationId, firstName, lastName]
    );

    await transaction.commit();
    transaction.release();

    return { leader_id, association_id: associationId };
  } catch (err) {
    await transaction.rollback();
    throw err;
  }
}

// Reject Association leader
async function rejectAssociationLeader(data) {
  const { leader_id } = data;

  if (!leader_id) {
    throw new Error("leader_id is required");
  }

  const [leaders] = await conn.query(
    "SELECT user_id, role FROM users WHERE user_id = ?",
    [leader_id]
  );

  if (!leaders.length) {
    throw new Error("Association leader not found");
  }

  if (leaders[0].role !== "ASSOCIATION_LEADER") {
    throw new Error("User is not an Association leader");
  }

  await conn.query(
    "DELETE FROM association_leaders WHERE user_id = ?",
    [leader_id]
  );
}

// Get all Association leaders
async function getAllAssociationLeaders(status) {
  let query = `
    SELECT 
      u.user_id,
      u.name,
      u.email,
      u.role,
      u.is_verified,
      u.created_at,
      a.association_id,
      a.name AS association_name
    FROM users u
    LEFT JOIN association_leaders al ON u.user_id = al.user_id
    LEFT JOIN associations a ON al.association_id = a.association_id
    WHERE u.role = 'ASSOCIATION_LEADER'
  `;

  if (status === "approved") {
    query += " AND al.user_id IS NOT NULL";
  } else if (status === "pending") {
    query += " AND al.user_id IS NULL";
  }

  query += " ORDER BY u.created_at DESC";

  const rows = await conn.query(query);
  return rows;
}

module.exports = {
  getPendingAssociationLeaders,
  approveAssociationLeader,
  rejectAssociationLeader,
  getAllAssociationLeaders,
};
