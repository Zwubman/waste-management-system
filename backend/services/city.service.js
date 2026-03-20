const conn = require("../config/db.config");
const bcrypt = require("bcrypt");

// ---------------- RESOURCE REQUESTS ----------------
async function getResourceRequests({ status, sub_city }) {
  let query = `
    SELECT 
      rr.*, u.name AS requested_by
    FROM resource_requests rr
    LEFT JOIN users u ON rr.sub_city_admin_id = u.user_id
    WHERE 1=1
  `;
  const params = [];

  if (status) {
    query += " AND rr.status = ?";
    params.push(status);
  }
  if (sub_city) {
    query += " AND rr.sub_city = ?";
    params.push(sub_city);
  }

  query += " ORDER BY rr.created_at DESC";

  try {
    const [rows] = await conn.query(query, params);
    return { data: rows, count: rows.length };
  } catch (err) {
    if (err.code === "ER_NO_SUCH_TABLE") {
      return { data: [], count: 0 };
    }
    throw err;
  }
}

async function updateResourceRequest(id, { status, city_admin_response }) {
  if (!status) {
    throw Object.assign(new Error("Status is required"), { statusCode: 400 });
  }

  const allowed = ["Pending", "Approved", "Rejected", "In-Progress", "Completed"];
  if (!allowed.includes(status)) {
    throw Object.assign(new Error("Invalid status"), { statusCode: 400 });
  }

  await conn.query(
    `UPDATE resource_requests
     SET status=?, city_admin_response=?, updated_at=NOW()
     WHERE id=?`,
    [status, city_admin_response || null, id]
  );

  const [rows] = await conn.query(
    "SELECT * FROM resource_requests WHERE id=?",
    [id]
  );

  if (!rows.length) {
    throw Object.assign(new Error("Resource request not found"), {
      statusCode: 404,
    });
  }

  return {
    message: "Resource request updated successfully",
    data: rows[0],
  };
}

// ---------------- POLICIES ----------------
async function getPolicies({ category, status }) {
  let query = `
    SELECT p.*, u.name AS created_by_name
    FROM policies p
    LEFT JOIN users u ON p.created_by = u.user_id
    WHERE 1=1
  `;
  const params = [];

  if (category) {
    query += " AND p.category=?";
    params.push(category);
  }
  if (status) {
    query += " AND p.status=?";
    params.push(status);
  }

  query += " ORDER BY p.created_at DESC";

  try {
    const [rows] = await conn.query(query, params);
    return { data: rows, count: rows.length };
  } catch (err) {
    if (err.code === "ER_NO_SUCH_TABLE") {
      return { data: [], count: 0 };
    }
    throw err;
  }
}

async function createPolicy(userId, data) {
  const { title, description, category, effective_date, status } = data;

  if (!title || !description) {
    throw Object.assign(
      new Error("Title and description are required"),
      { statusCode: 400 }
    );
  }

  const [result] = await conn.query(
    `INSERT INTO policies
     (title, description, category, effective_date, status, created_by)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [title, description, category || null, effective_date || null, status || "Active", userId]
  );

  const [rows] = await conn.query(
    "SELECT * FROM policies WHERE id=?",
    [result.insertId]
  );

  return { message: "Policy created successfully", data: rows[0] };
}

async function updatePolicy(id, data) {
  const fields = [];
  const params = [];

  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined) {
      fields.push(`${key}=?`);
      params.push(value);
    }
  });

  if (!fields.length) {
    throw Object.assign(new Error("No fields to update"), {
      statusCode: 400,
    });
  }

  params.push(id);

  await conn.query(
    `UPDATE policies SET ${fields.join(", ")}, updated_at=NOW() WHERE id=?`,
    params
  );

  const [rows] = await conn.query("SELECT * FROM policies WHERE id=?", [id]);
  if (!rows.length)
    throw Object.assign(new Error("Policy not found"), { statusCode: 404 });

  return { message: "Policy updated successfully", data: rows[0] };
}

async function deletePolicy(id) {
  const [rows] = await conn.query("SELECT id FROM policies WHERE id=?", [id]);
  if (!rows.length)
    throw Object.assign(new Error("Policy not found"), { statusCode: 404 });

  await conn.query("DELETE FROM policies WHERE id=?", [id]);
  return { message: "Policy deleted successfully" };
}

// ---------------- DASHBOARD ----------------
async function getDashboard() {
  let waste = { total: 0 };
  let weekly = { avg: 0 };
  let monthly = { avg: 0 };

  try {
    const [wasteResult] = await conn.query(
      `SELECT COUNT(*) * 50 AS total FROM collection_requests WHERE status='Completed'`
    );
    waste = wasteResult[0] || { total: 0 };
  } catch (err) {
    console.warn("Waste query error:", err.message);
    waste = { total: 0 };
  }

  try {
    const [weeklyResult] = await conn.query(
      `SELECT COUNT(*) * 50 / 7 AS avg FROM collection_requests
       WHERE status='Completed' AND created_at >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)`
    );
    weekly = weeklyResult[0] || { avg: 0 };
  } catch (err) {
    console.warn("Weekly query error:", err.message);
    weekly = { avg: 0 };
  }

  try {
    const [monthlyResult] = await conn.query(
      `SELECT COUNT(*) * 50 / 30 AS avg FROM collection_requests
       WHERE status='Completed' AND created_at >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)`
    );
    monthly = monthlyResult[0] || { avg: 0 };
  } catch (err) {
    console.warn("Monthly query error:", err.message);
    monthly = { avg: 0 };
  }

  let delays = [];
  try {
    const [delaysResult] = await conn.query(
      `SELECT sc.sub_city_id, sc.name,
       DATEDIFF(CURDATE(), COALESCE(MAX(k.last_collection_date),
       DATE_SUB(CURDATE(), INTERVAL 3 DAY))) AS delay_days
       FROM sub_cities sc
       LEFT JOIN kebeles k ON sc.sub_city_id = k.sub_city_id
       GROUP BY sc.sub_city_id, sc.name
       HAVING delay_days > 1
       LIMIT 10`
    );
    delays = delaysResult || [];
  } catch (err) {
    console.warn("Delays query error:", err.message);
    delays = [];
  }

  return {
    total_waste_collected_kg: waste.total || 0,
    subcities_with_delays: delays,
    trend: {
      weekly_avg_kg: Math.round(weekly.avg || 0),
      monthly_avg_kg: Math.round(monthly.avg || 0),
    },
  };
}

// ---------------- SUB CITIES ----------------
async function getSubCities() {
  const [rows] = await conn.query(
    `SELECT sc.sub_city_id AS subcity_id, sc.name,
     COUNT(DISTINCT k.kebele_id) AS kebele_count
     FROM sub_cities sc
     LEFT JOIN kebeles k ON sc.sub_city_id = k.sub_city_id
     GROUP BY sc.sub_city_id`
  );
  return rows;
}

async function getSubCitySummary(id) {
  const subCityId = Number(id);
  if (!Number.isFinite(subCityId))
    throw Object.assign(new Error("Invalid sub-city id"), { statusCode: 400 });

  const [rows] = await conn.query(
    "SELECT name FROM sub_cities WHERE sub_city_id=?",
    [subCityId]
  );
  if (!rows.length)
    throw Object.assign(new Error("Sub-city not found"), { statusCode: 404 });

  return { sub_city: rows[0].name };
}

// Create subcity
async function createSubcity({ name }) {
  // For now, we'll use a default city_id = 1
  // In a real application, you might want to handle multiple cities
  const city_id = 1;
  
  const query = `
    INSERT INTO sub_cities (city_id, name)
    VALUES (?, ?)
  `;
  
  try {
    const result = await conn.query(query, [1, name]);
    
    // Return the created subcity
    const newSubcity = await conn.query(
      "SELECT * FROM sub_cities WHERE sub_city_id = ?",
      [result.insertId]
    );
    
    if (!newSubcity || newSubcity.length === 0) {
      // If query fails, return basic info from insert result
      return {
        sub_city_id: result.insertId,
        city_id: 1,
        name: name
      };
    }
    
    return newSubcity[0];
  } catch (err) {
    console.error('Error in createSubcity:', err);
    throw err;
  }
}

// Create subcity admin with user creation
async function createSubcityAdmin({ sub_city_id, first_name, last_name, email, password, phone_number }) {
  const transaction = await conn.getTransactionConnection();
  
  try {
    // Validate required fields
    if (!sub_city_id || !first_name || !last_name || !email || !password) {
      throw new Error("sub_city_id, first_name, last_name, email, and password are required");
    }
    
    // Step 1: Create user first
    console.log("Creating user for subcity admin...");
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    const userResult = await transaction.query(
      "INSERT INTO users (role, email, password_hash, phone_number) VALUES (?, ?, ?, ?)",
      ["SUB_CITY_ADMIN", email, hashedPassword, phone_number]
    );
    
    console.log("User insert result:", userResult);
    
    // Get the user ID - try multiple methods
    let userId;
    if (userResult.insertId) {
      userId = userResult.insertId;
    } else if (userResult[0] && userResult[0].insertId) {
      userId = userResult[0].insertId;
    } else {
      // Fallback: query the last inserted ID
      const lastIdResult = await transaction.query("SELECT LAST_INSERT_ID() as userId");
      userId = lastIdResult[0]?.userId;
    }
    
    if (!userId) {
      throw new Error("Failed to retrieve user ID after insertion");
    }
    
    console.log(`✅ User created with ID: ${userId}`);
    
    // Step 2: Create subcity admin record
    console.log("Creating subcity admin record...");
    const adminResult = await transaction.query(
      "INSERT INTO subcity_admins (user_id, sub_city_id, first_name, last_name) VALUES (?, ?, ?, ?)",
      [userId, sub_city_id, first_name, last_name]
    );
    
    console.log("Admin insert result:", adminResult);
    
    // Get the subcity admin ID - try multiple methods
    let adminId;
    if (adminResult.insertId) {
      adminId = adminResult.insertId;
    } else if (adminResult[0] && adminResult[0].insertId) {
      adminId = adminResult[0].insertId;
    } else {
      // Fallback: query the last inserted ID
      const lastAdminIdResult = await transaction.query("SELECT LAST_INSERT_ID() as adminId");
      adminId = lastAdminIdResult[0]?.adminId;
    }
    
    if (!adminId) {
      throw new Error("Failed to retrieve admin ID after insertion");
    }
    
    // Commit transaction
    await transaction.commit();
    console.log(`✅ Subcity admin created with ID: ${adminId}`);
    
    // Return the created subcity admin
    const newAdmin = await conn.query(
      "SELECT * FROM subcity_admins WHERE subcity_admin_id = ?",
      [adminId]
    );
    
    if (!newAdmin || newAdmin.length === 0) {
      // If query fails, return basic info from insert result
      return {
        subcity_admin_id: adminId,
        user_id: userId,
        sub_city_id: sub_city_id,
        first_name: first_name,
        last_name: last_name
      };
    }
    
    return newAdmin[0];
    
  } catch (err) {
    // Rollback transaction if any step fails
    await transaction.rollback();
    console.error('Error in createSubcityAdmin:', err);
    throw err;
  }
}

// Get subcities with their admin details
async function getSubCitiesWithAdmins() {
  const query = `
    SELECT 
      sc.sub_city_id,
      sc.name,
      sc.city_id,
      c.name AS city_name,
      sa.subcity_admin_id,
      sa.first_name,
      sa.last_name,
      u.user_id,
      u.email,
      u.phone_number,
      u.role,
      u.created_at
    FROM sub_cities sc
    LEFT JOIN cities c ON sc.city_id = c.city_id
    LEFT JOIN subcity_admins sa ON sc.sub_city_id = sa.sub_city_id
    LEFT JOIN users u ON sa.user_id = u.user_id
    ORDER BY sc.name
  `;
  
  try {
    const rows = await conn.query(query);
    
    // Transform the flat results into nested structure
    const subcities = {};
    
    rows.forEach(row => {
      if (!subcities[row.sub_city_id]) {
        subcities[row.sub_city_id] = {
          sub_city_id: row.sub_city_id,
          name: row.name,
          city_id: row.city_id,
          city_name: row.city_name,
          admin: null
        };
      }
      
      // Add admin details if they exist
      if (row.user_id) {
        subcities[row.sub_city_id].admin = {
          subcity_admin_id: row.subcity_admin_id,
          first_name: row.first_name,
          last_name: row.last_name,
          user: {
            user_id: row.user_id,
            email: row.email,
            phone_number: row.phone_number,
            role: row.role,
            created_at: row.created_at
          }
        };
      }
    });
    
    return Object.values(subcities);
  } catch (err) {
    console.error('Error in getSubCitiesWithAdmins:', err);
    throw err;
  }
}

// Delete subcity
async function deleteSubcity(subcityId) {
  const transaction = await conn.getTransactionConnection();
  
  try {
    // Check if subcity exists
    const [subcity] = await transaction.query(
      "SELECT sub_city_id FROM sub_cities WHERE sub_city_id = ?",
      [subcityId]
    );
    
    if (!subcity || subcity.length === 0) {
      throw new Error("Subcity not found");
    }
    
    // Delete subcity (cascade will handle related records)
    await transaction.query(
      "DELETE FROM sub_cities WHERE sub_city_id = ?",
      [subcityId]
    );
    
    await transaction.commit();
    console.log(`✅ Subcity ${subcityId} deleted successfully`);
    
    return { deleted: true, subcityId };
  } catch (err) {
    await transaction.rollback();
    console.error('Error in deleteSubcity:', err);
    throw err;
  }
}

module.exports = {
  getDashboard,
  getSubCities,
  getSubCitiesWithAdmins,
  getSubCitySummary,
  getResourceRequests,
  updateResourceRequest,
  getPolicies,
  createPolicy,
  updatePolicy,
  deletePolicy,
  createSubcity,
  createSubcityAdmin,
  deleteSubcity,
};
