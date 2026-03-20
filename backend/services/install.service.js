// Import the query function from the db.config.js file
const conn = require("../config/db.config");
// Import the fs module to read our sql file
const fs = require("fs");
// Import the bcrypt module
const bcrypt = require("bcrypt");
// Write a function to create the database tables
async function install() {
  // Create a variable to hold the path to the sql file
  const queryfile = __dirname + "/sql/initial.sql";
  // console.log(queryfile);
  // Temporary variable, used to store all queries, the return message and the current query
  let queries = [];
  let finalMessage = {};
  let templine = "";
  // Read the sql file
  const lines = await fs.readFileSync(queryfile, "utf-8").split("\n");
  // Create a promise to handle the asynchronous reading of the file and storing of the queries in the variables
  const executed = await new Promise((resolve, reject) => {
    // Iterate over all lines
    lines.forEach((line) => {
      if (line.trim().startsWith("--") || line.trim() === "") {
        // Skip if it's a comment or empty line
        return;
      }
      templine += line;
      if (line.trim().endsWith(";")) {
        // If it has a semicolon at the end, it's the end of the query
        // Prepare the individual query
        const sqlQuery = templine.trim();
        // Add query to the list of queries
        queries.push(sqlQuery);
        templine = "";
      }
    });
    resolve("Queries are added to the list");
  });
  //Loop through the queries and execute them one by one asynchronously
  for (let i = 0; i < queries.length; i++) {
    try {
      const result = await conn.query(queries[i]);
      console.log("Table created");
    } catch (err) {
      console.log("Err Occurred - Table not created");
      console.log(err);
      finalMessage.message = "Not all tables are created";
    }
  }
  // add the initial super admin to the database
  // Function to create the initial super admin
  async function createInitialSuperAdmin() {
    const result = await conn.query(
      "SELECT * FROM users WHERE role = 'CITY_ADMIN'"
    );
    console.log(result);
    if (result.length > 0) {
      console.log("Super admin already exists");
      return;
    }

    // Get transaction connection to ensure data integrity
    const transaction = await conn.getTransactionConnection();

    try {
      // Step 1: Create Bahir Dar city first
      console.log("🏙️ Creating Bahir Dar city...");
      const cityInsertResult = await transaction.query(
        "INSERT INTO cities (name) VALUES (?)",
        ["Bahir Dar"]
      );
      
      console.log("City insert result:", cityInsertResult);
      
      // Handle different transaction query result formats
      let cityId;
      if (cityInsertResult.insertId) {
        cityId = cityInsertResult.insertId;
      } else if (cityInsertResult[0] && cityInsertResult[0].insertId) {
        cityId = cityInsertResult[0].insertId;
      } else {
        throw new Error("Failed to retrieve city ID from insert operation. Result: " + JSON.stringify(cityInsertResult));
      }
      
      console.log(`✅ Bahir Dar city created with ID: ${cityId}`);

      // Step 2: Create user account
      console.log("👤 Creating city admin user...");
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash("123456", salt);

      const userInsertResult = await transaction.query(
        "INSERT INTO users (role, email, password_hash, phone_number) VALUES (?, ?, ?, ?)",
        ["CITY_ADMIN", "superadmin@gmail.com", hashedPassword, "096224010"]
      );
      
      console.log("User insert result:", userInsertResult);
      
      // Handle different transaction query result formats
      let userId;
      if (userInsertResult.insertId) {
        userId = userInsertResult.insertId;
      } else if (userInsertResult[0] && userInsertResult[0].insertId) {
        userId = userInsertResult[0].insertId;
      } else {
        throw new Error("Failed to retrieve user ID from insert operation. Result: " + JSON.stringify(userInsertResult));
      }
      
      console.log(`✅ User created with ID: ${userId}`);

      // Step 3: Create city admin with proper city_id
      console.log("👨‍💼 Creating city admin record...");
      await transaction.query(
        "INSERT INTO city_admins(user_id, city_id, first_name, last_name) VALUES (?, ?, ?, ?)",
        [userId, cityId, "wondesen", "getaneh"]
      );
      console.log(`✅ City admin created for city ID: ${cityId}`);

      // Step 4: Commit transaction
      await transaction.commit();
      console.log("✅ Transaction committed successfully");

      console.log("✅ Super admin created with Bahir Dar city");

      const values = [
        ["RESIDENTIAL", 80.0, 0.3],
        ["MARKET", 65.0, 0.7],
        ["TRANSPORT_HUB", 60.0, 0.8],
      ];

      // This syntax is the most compatible across all Node.js MySQL drivers
      const sql =
        "INSERT INTO municipality_rules (kebele_type, threshold_percent, area_importance_weight) VALUES ?";

      try {
        // We pass the values as [values] (an array containing the list of arrays)
        // This is the specific format mysql2 requires for the '?' to work
        await conn.query(sql, [values]);
        console.log("✅ Municipality rules inserted successfully");
      } catch (err) {
        console.log("Err Occurred - Municipality rules not inserted");
        console.log(err);
        finalMessage.message = "Municipality rules not inserted";
      }

    } catch (err) {
      // Rollback transaction if any step fails
      await transaction.rollback();
      console.log("❌ Transaction rolled back due to error:", err);
      finalMessage.message = "Failed to create city admin and city";
      throw err;
    }
  }

  // Prepare the final message to return to the controller
  if (!finalMessage.message) {
    await createInitialSuperAdmin();
    finalMessage.message = "All tables are created";
    finalMessage.status = 200;
  } else {
    finalMessage.status = 500;
  }
  // Return the final message
  return finalMessage;
}
// Export the install function for use in the controller
module.exports = { install };
