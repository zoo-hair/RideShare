SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS ticket_messages;
DROP TABLE IF EXISTS support_tickets;
DROP TABLE IF EXISTS driver_applications;
DROP TABLE IF EXISTS service_orders;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS rides;
DROP TABLE IF EXISTS users;

SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  ui_id VARCHAR(30) NOT NULL UNIQUE,
  phone VARCHAR(30) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('student', 'driver', 'admin', 'manager', 'support') NOT NULL DEFAULT 'student',
  gender ENUM('male', 'female', 'other', 'prefer_not_to_say') NOT NULL DEFAULT 'prefer_not_to_say',
  department VARCHAR(120) NULL,
  avatar_url VARCHAR(500) NULL,
  rating DECIMAL(2, 1) NOT NULL DEFAULT 4.8,
  total_rides INT UNSIGNED NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_users_role (role)
) ENGINE=InnoDB;

CREATE TABLE rides (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  driver_id INT UNSIGNED NOT NULL,
  vehicle_type ENUM('car', 'microbus', 'bike') NOT NULL DEFAULT 'car',
  vehicle_model VARCHAR(100) NOT NULL,
  vehicle_plate VARCHAR(40) NOT NULL,
  origin VARCHAR(100) NOT NULL,
  destination VARCHAR(100) NOT NULL,
  departure_time DATETIME NOT NULL,
  seats_total TINYINT UNSIGNED NOT NULL,
  seats_available TINYINT UNSIGNED NOT NULL,
  fare_per_seat DECIMAL(10, 2) NOT NULL,
  female_only TINYINT(1) NOT NULL DEFAULT 0,
  notes VARCHAR(500) NULL,
  status ENUM('open', 'full', 'completed', 'cancelled') NOT NULL DEFAULT 'open',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_rides_driver
    FOREIGN KEY (driver_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT chk_ride_seats
    CHECK (seats_total BETWEEN 1 AND 8 AND seats_available <= seats_total),
  INDEX idx_rides_route_time (origin, destination, departure_time),
  INDEX idx_rides_status_time (status, departure_time),
  INDEX idx_rides_driver (driver_id)
) ENGINE=InnoDB;

CREATE TABLE bookings (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ride_id INT UNSIGNED NOT NULL,
  passenger_id INT UNSIGNED NOT NULL,
  seats TINYINT UNSIGNED NOT NULL DEFAULT 1,
  total_fare DECIMAL(10, 2) NOT NULL,
  pickup_note VARCHAR(300) NULL,
  status ENUM('confirmed', 'cancelled', 'completed') NOT NULL DEFAULT 'confirmed',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_bookings_ride
    FOREIGN KEY (ride_id) REFERENCES rides(id) ON DELETE CASCADE,
  CONSTRAINT fk_bookings_passenger
    FOREIGN KEY (passenger_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY uq_booking_passenger_ride (ride_id, passenger_id),
  INDEX idx_bookings_passenger (passenger_id, status)
) ENGINE=InnoDB;

CREATE TABLE service_orders (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  service_type ENUM('bike', 'car', 'food', 'parcel') NOT NULL,
  pickup_location VARCHAR(120) NOT NULL,
  dropoff_location VARCHAR(120) NOT NULL,
  scheduled_for DATETIME NOT NULL,
  item_details VARCHAR(500) NULL,
  contact_phone VARCHAR(30) NOT NULL,
  distance_km DECIMAL(5, 1) NOT NULL,
  estimated_fare DECIMAL(10, 2) NOT NULL,
  status ENUM('requested', 'accepted', 'in_progress', 'completed', 'cancelled') NOT NULL DEFAULT 'requested',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_service_orders_user
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_service_orders_user (user_id, created_at),
  INDEX idx_service_orders_status (status)
) ENGINE=InnoDB;

CREATE TABLE driver_applications (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL UNIQUE,
  vehicle_type ENUM('car', 'microbus', 'bike') NOT NULL,
  vehicle_model VARCHAR(100) NOT NULL,
  vehicle_plate VARCHAR(40) NOT NULL,
  license_number VARCHAR(60) NOT NULL,
  experience_years TINYINT UNSIGNED NOT NULL DEFAULT 0,
  bio VARCHAR(600) NULL,
  status ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
  admin_note VARCHAR(400) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_driver_applications_user
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_driver_applications_status (status)
) ENGINE=InnoDB;

CREATE TABLE support_tickets (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NULL,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  subject VARCHAR(180) NOT NULL,
  category ENUM('account', 'ride', 'payment', 'safety', 'driver', 'other') NOT NULL DEFAULT 'other',
  message TEXT NOT NULL,
  status ENUM('open', 'in_progress', 'resolved') NOT NULL DEFAULT 'open',
  priority ENUM('low', 'medium', 'high') NOT NULL DEFAULT 'medium',
  assigned_to INT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_support_tickets_user
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  CONSTRAINT fk_support_tickets_assignee
    FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_support_tickets_status (status),
  INDEX idx_support_tickets_priority (priority),
  INDEX idx_support_tickets_assigned (assigned_to)
) ENGINE=InnoDB;

CREATE TABLE ticket_messages (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ticket_id INT UNSIGNED NOT NULL,
  author_id INT UNSIGNED NULL,
  author_name VARCHAR(120) NOT NULL,
  author_role VARCHAR(20) NOT NULL DEFAULT 'student',
  body TEXT NOT NULL,
  is_internal TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_ticket_messages_ticket
    FOREIGN KEY (ticket_id) REFERENCES support_tickets(id) ON DELETE CASCADE,
  CONSTRAINT fk_ticket_messages_author
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_ticket_messages_ticket (ticket_id, created_at)
) ENGINE=InnoDB;

