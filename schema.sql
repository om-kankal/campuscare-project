CREATE DATABASE IF NOT EXISTS campuscare;
USE campuscare;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    roll_number VARCHAR(50),
    branch VARCHAR(100),
    year VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Optional: Add a test user
INSERT IGNORE INTO users (name, email, password, roll_number, branch, year)
VALUES ('Priya K.', 'priya@campuscare.com', '$2b$12$examplehashedpassword1234567890', 'BT22CSE045', 'B.Tech Computer Science', '3rd Year');