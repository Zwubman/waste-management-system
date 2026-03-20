const conn = require("../config/db.config");
// the service function to get all collection requests for a given sub-city
const getSubCityRequests = async (sub_city_id) => {
  const query = `
      SELECT 
        cr.request_id,
        cr.request,
        cr.status,
        cr.created_at,
        k.name AS kebele_name,
        k.kebele_id,
        c.first_name,
        c.last_name
      FROM collection_requests cr
      JOIN citizens c ON cr.citizen_id = c.citizen_id
      JOIN kebeles k ON cr.kebele_id = k.kebele_id
      WHERE k.sub_city_id = ? AND cr.status = 'ACTIVE'
      ORDER BY cr.created_at DESC;
    `;
  const rows = await conn.query(query, [sub_city_id]);
  return rows;
};
// the backend service function to assign a collection task to an association for a specific kebele

const assignTaskToAssociation = async ({
  kebele_id,
  association_id,
  sub_city_id,
  priority_score,
}) => {
  // get a transaction connection
  const conn1 = await conn.getTransactionConnection();

  try {
    // 1. Create the Task
    const [taskResult] = await conn1.query(
      `INSERT INTO collection_tasks (kebele_id, association_id, sub_city_id, priority_score, status) 
         VALUES (?, ?, ?, ?, 'ASSIGNED')`,
      [kebele_id, association_id, sub_city_id, priority_score],
    );

    // // 2. Create the Notification
    // await conn1.execute(
    //   `INSERT INTO notifications (association_id, message, status)
    //      VALUES (?, ?, 'UNREAD')`,
    //   [association_id, `New task assigned for Kebele ID: ${kebele_id}`]
    // );

    await conn1.commit();
    return taskResult.insertId;
  } catch (error) {
    await conn1.rollback();
    throw error;
  } finally {
    conn1.release();
  }
};

// the backend service function to fetch all currently assigned, accepted and  in-progress tasks for a sub-city
const getActiveTasksBySubCity = async (subCityId) => {
  const query = `
            SELECT 
                ct.task_id, 
                ct.status, 
                ct.created_at, 
                k.name AS kebele_name, 
                a.name AS association_name
            FROM collection_tasks ct
            JOIN kebeles k ON ct.kebele_id = k.kebele_id
            JOIN associations a ON ct.association_id = a.association_id
            WHERE ct.sub_city_id = ? AND ct.status IN ('ASSIGNED','ACCEPTED', 'IN_PROGRESS')
            ORDER BY ct.created_at DESC
        `;

  const rows = await conn.query(query, [subCityId]);
  return rows;
};

// the backend service code to Fetch current task for an association
const getTaskByAssociation = async (associationId) => {
  const query = `
      SELECT ct.*, k.name as kebele_name, a.name 
      FROM collection_tasks ct
      JOIN kebeles k ON ct.kebele_id = k.kebele_id
      JOIN associations a ON ct.association_id = a.association_id
      WHERE ct.association_id = ? AND ct.status != 'COMPLETED'
      LIMIT 1`;
  const rows = await conn.query(query, [associationId]);
  return rows[0];
};

// the backend service function to Update status and handle business logic (like clearing waste)
const updateStatus = async (taskId, status) => {
  const query = `UPDATE collection_tasks SET status = ? WHERE task_id = ?`;
  await conn.query(query, [status, taskId]);

  if (status === "COMPLETED") {
    const task = await conn.query(
      `SELECT kebele_id FROM collection_tasks WHERE task_id = ?`,
      [taskId],
    );
    await conn.query(
      `UPDATE kebeles SET current_waste_kg = 0 WHERE kebele_id = ?`,
      [task[0].kebele_id],
    );
  }
  return { success: true, status };
};

// Broadcast notification to residents of a kebele
// async createBroadcast(kebeleId, message) {
//   const query = `
//     INSERT INTO notifications (user_id, message)
//     SELECT user_id, ? FROM users
//     WHERE kebele_id = ? AND role = 'RESIDENT'`;
//   await db.execute(query, [message, kebeleId]);
//   return { success: true };
// };

// export the service functions
const requestService = {
  getSubCityRequests,
  assignTaskToAssociation,
  getActiveTasksBySubCity,
  getTaskByAssociation,
  updateStatus,
};

module.exports = requestService;
