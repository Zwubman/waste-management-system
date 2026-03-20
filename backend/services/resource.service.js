const conn = require("../config/db.config");

async function createResourceRequest(data) {
  const { sub_city_id, category, item_name, quantity, urgency_level, reason } =
    data;

  const query = `
    INSERT INTO resource_requests 
    (sub_city_id, category, item_name, quantity, urgency_level, reason) 
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  try {
    // Using the established pool from your db.config
    const [result] = await conn.query(query, [
      sub_city_id,
      category,
      item_name,
      quantity,
      urgency_level,
      reason,
    ]);

    return result.insertId;
  } catch (err) {
    console.error("Database Error in createResourceRequest:", err.message);
    throw err;
  }
}
//export the resource service functions
module.exports = {
  createResourceRequest,
};
