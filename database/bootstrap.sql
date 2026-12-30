-- Run once as a MySQL administrator:
-- mysql -u root -p < database/bootstrap.sql

CREATE DATABASE IF NOT EXISTS rideshare
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'rideshare'@'127.0.0.1'
  IDENTIFIED BY 'rideshare_dev';
CREATE USER IF NOT EXISTS 'rideshare'@'localhost'
  IDENTIFIED BY 'rideshare_dev';

GRANT ALL PRIVILEGES ON rideshare.* TO 'rideshare'@'127.0.0.1';
GRANT ALL PRIVILEGES ON rideshare.* TO 'rideshare'@'localhost';
FLUSH PRIVILEGES;

