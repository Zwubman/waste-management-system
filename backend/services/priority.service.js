// import the database connection
const conn = require("../config/db.config");
// the service function to get the information of the kebeles along with their priority data
async function getPriorityData(sub_city_id) {
  const query = `
        SELECT 
            k.*, 
            r.threshold_percent, 
            r.area_importance_weight,
            (SELECT COUNT(*) FROM collection_requests WHERE kebele_id = k.kebele_id AND status = 'ACTIVE') as request_count
        FROM kebeles k
        JOIN municipality_rules r ON k.rule_id = r.rule_id
        LEFT JOIN collection_tasks ct ON k.kebele_id = ct.kebele_id 
             AND ct.status IN ('ASSIGNED', 'IN_PROGRESS')
        WHERE k.sub_city_id = ? 
        AND ct.task_id IS NULL; -- This line filters out kebeles that have active tasks
    `;
  //   excute the query within a transaction. this is to ensure data consistency
  const conn1 = await conn.getTransactionConnection();
  const [rows] = await conn1.query(query, [sub_city_id]);
  return rows;
}

module.exports = { getPriorityData };
