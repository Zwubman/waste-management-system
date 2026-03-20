const conn = require("../config/db.config");

// Get all kebeles
async function getAllKebeles() {
  const query = `
    SELECT k.kebele_id, k.name, k.population, k.waste_rate_per_person, k.max_capacity_kg,
           s.name as sub_city_name, c.name as city_name
    FROM kebeles k
    JOIN sub_cities s ON k.sub_city_id = s.sub_city_id
    JOIN cities c ON s.city_id = c.city_id
    ORDER BY k.name ASC
  `;
  const rows = await conn.query(query);
  return rows;
}

// the service Function to get kebele types from municipality_rules table
async function getKebeleTypes() {
  const rows = await conn.query(
    "SELECT rule_id, kebele_type FROM municipality_rules"
  );
  return rows;
}
// the service function to add a new kebele of the sub-city
async function createKebele(kebeleData) {
  const {
    sub_city_id,
    rule_id,
    name,
    population,
    waste_rate_per_person,
    max_capacity_kg,
    last_collection_date,
  } = kebeleData;

  const query = `
    INSERT INTO kebeles 
    (sub_city_id, rule_id, name, population, waste_rate_per_person, max_capacity_kg, last_collection_date) 
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  const result = await conn.query(query, [
    sub_city_id,
    rule_id,
    name,
    population,
    waste_rate_per_person,
    max_capacity_kg,
    last_collection_date,
  ]);
  console.log(result);
  return result;
}
// the service function to get the kebeles of a given sub-city
async function getKebelesBySubCity(sub_city_id) {
  const query = `
    SELECT k.*, r.kebele_type 
    FROM kebeles k
    JOIN municipality_rules r ON k.rule_id = r.rule_id
    WHERE k.sub_city_id = ?
    ORDER BY k.name ASC
  `;
  const rows = await conn.query(query, [sub_city_id]);
  return rows;
}

module.exports = { getAllKebeles, getKebeleTypes, createKebele, getKebelesBySubCity };
