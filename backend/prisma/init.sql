-- Initial database setup
CREATE DATABASE IF NOT EXISTS real_estate_db;
USE real_estate_db;

-- Create user if not exists
CREATE USER IF NOT EXISTS 'real_estate_user'@'%' IDENTIFIED BY 'real_estate_password';
GRANT ALL PRIVILEGES ON real_estate_db.* TO 'real_estate_user'@'%';
FLUSH PRIVILEGES;