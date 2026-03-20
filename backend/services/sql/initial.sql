-- 1.to create the city table
CREATE TABLE cities (
    city_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);
-- 2.to create the sub city table
CREATE TABLE sub_cities (
    sub_city_id INT AUTO_INCREMENT PRIMARY KEY,
    city_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    FOREIGN KEY (city_id) REFERENCES cities(city_id)
        ON DELETE CASCADE
);
-- 3. Create the municipality_rules table FIRST
-- This table defines the math constants for the priority formula
CREATE TABLE municipality_rules (
    rule_id INT AUTO_INCREMENT PRIMARY KEY,
    kebele_type VARCHAR(50) NOT NULL UNIQUE,
    threshold_percent FLOAT NOT NULL,
    area_importance_weight FLOAT NOT NULL
);
-- 4. Create the updated kebeles table
-- Note: 'kebele_type' is replaced by 'rule_id'
CREATE TABLE kebeles (
    kebele_id INT AUTO_INCREMENT PRIMARY KEY,
    sub_city_id INT NOT NULL,
    rule_id INT NOT NULL,  
    name VARCHAR(100) NOT NULL,
    population INT NOT NULL,
    waste_rate_per_person FLOAT NOT NULL,
    max_capacity_kg FLOAT NOT NULL,
    last_collection_date DATE,
    FOREIGN KEY (sub_city_id) REFERENCES sub_cities(sub_city_id) ON DELETE CASCADE,
    FOREIGN KEY (rule_id) REFERENCES municipality_rules(rule_id)
);
-- 5. to create the users table
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    role ENUM(
        'CITY_ADMIN',
        'SUB_CITY_ADMIN',
        'ASSOCIATION_LEADER',
        'CITIZEN'
    ) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- 6. to create the city admins table
CREATE TABLE city_admins (
    city_admin_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    city_id INT NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
        ON DELETE CASCADE,
         FOREIGN KEY (city_id) REFERENCES cities(city_id)
        ON DELETE CASCADE
);
-- 7.to create the sub city admins table
CREATE TABLE subcity_admins (
    subcity_admin_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    sub_city_id INT NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
        ON DELETE CASCADE,
    FOREIGN KEY (sub_city_id) REFERENCES sub_cities(sub_city_id)
        ON DELETE CASCADE
);

-- 8.to create the associations or task collectors table
CREATE TABLE associations (
    association_id INT AUTO_INCREMENT PRIMARY KEY,
    sub_city_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    truck_count INT NOT NULL,
    worker_count INT NOT NULL,
    FOREIGN KEY (sub_city_id) REFERENCES sub_cities(sub_city_id)
        ON DELETE CASCADE
);
-- 9. to create the association leaders table
CREATE TABLE association_leaders (
    leader_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    association_id INT NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
        ON DELETE CASCADE,
        FOREIGN KEY (association_id)
REFERENCES associations(association_id)
ON DELETE CASCADE
);
-- 10. to create the collection_task table
CREATE TABLE collection_tasks (
    task_id INT AUTO_INCREMENT PRIMARY KEY,
    kebele_id INT NOT NULL,
    sub_city_id INT NOT NULL,
    association_id INT NOT NULL,
    priority_score FLOAT NOT NULL,
    status ENUM('PENDING','ASSIGNED','ACCEPTED','IN_PROGRESS','COMPLETED') DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (kebele_id) REFERENCES kebeles(kebele_id),
    FOREIGN KEY (sub_city_id) REFERENCES sub_cities(sub_city_id),
    FOREIGN KEY (association_id) REFERENCES associations(association_id)
);
-- 11. to create the citizens or the customers table
CREATE TABLE citizens (
    citizen_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    kebele_id INT NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
        ON DELETE CASCADE,
    FOREIGN KEY (kebele_id) REFERENCES kebeles(kebele_id)
        ON DELETE CASCADE
);
-- 12 to create the citizen requests or the feedback table
CREATE TABLE collection_requests (
    request_id INT AUTO_INCREMENT PRIMARY KEY,
    citizen_id INT NOT NULL,
    kebele_id INT NOT NULL,
    request TEXT NOT NULL,
    status ENUM('ACTIVE','EXPIRED') DEFAULT 'ACTIVE',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (citizen_id) REFERENCES citizens(citizen_id)
        ON DELETE CASCADE,
    FOREIGN KEY (kebele_id) REFERENCES kebeles(kebele_id)
        ON DELETE CASCADE
);
-- 13. to create the notifications table
CREATE TABLE notifications (
    notification_id INT AUTO_INCREMENT PRIMARY KEY,
    association_id INT NOT NULL,
    kebele_id INT NOT NULL,
    message TEXT NOT NULL,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (association_id) REFERENCES associations(association_id),
    FOREIGN KEY (kebele_id) REFERENCES kebeles(kebele_id)
);
-- 14. to create the table for the  requests made by the citizen, associatio and the sub-city 

CREATE TABLE conversations (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,

    type ENUM('support', 'resource') NOT NULL,

    created_by_user_id BIGINT NOT NULL,
    created_by_role ENUM(
        'citizen',
        'collector',
        'sub_city_admin',
        'city_admin'
    ) NOT NULL,

    target_role ENUM(
        'collector',
        'sub_city_admin',
        'city_admin'
    ) NOT NULL,
    -- THIS is what routes the conversation

    status ENUM('open', 'closed') DEFAULT 'open',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- 15. to create the messages table for the conversations
CREATE TABLE conversation_messages (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    conversation_id BIGINT NOT NULL,
    sender_user_id BIGINT NOT NULL,
    sender_role ENUM(
        'citizen',
        'collector',
        'sub_city_admin',
        'city_admin'
    ) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (conversation_id)
        REFERENCES conversations(id)
        ON DELETE CASCADE
);
