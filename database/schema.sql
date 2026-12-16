CREATE DATABASE IF NOT EXISTS rong CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE rong;
SET NAMES utf8mb4;
CREATE TABLE IF NOT EXISTS `users` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `full_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('customer','staff') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'customer',
  `license_number` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `license_class` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `license_date` date DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `phone` (`phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `vehicle_types` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(70) COLLATE utf8mb4_unicode_ci NOT NULL,
  `brand` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type` enum('Xe số','Xe tay ga','Xe côn tay') COLLATE utf8mb4_unicode_ci NOT NULL,
  `cc` smallint unsigned NOT NULL,
  `daily_price` int unsigned NOT NULL,
  `description` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`),
  CONSTRAINT `vehicle_types_chk_1` CHECK ((`cc` between 1 and 9999)),
  CONSTRAINT `vehicle_types_chk_2` CHECK ((`daily_price` between 1 and 99999999))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `vehicles` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `code` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `plate` varchar(18) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type_id` int unsigned NOT NULL,
  `km` int unsigned NOT NULL DEFAULT '0',
  `status` enum('ready','service') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ready',
  `note` varchar(400) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `code` (`code`),
  UNIQUE KEY `plate` (`plate`),
  KEY `fk_vehicles_type` (`type_id`),
  CONSTRAINT `fk_vehicles_type` FOREIGN KEY (`type_id`) REFERENCES `vehicle_types` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `vehicle_images` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `vehicle_id` int unsigned NOT NULL,
  `image_url` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sort_order` tinyint unsigned NOT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `vehicle_id` (`vehicle_id`,`sort_order`),
  CONSTRAINT `fk_images_vehicle` FOREIGN KEY (`vehicle_id`) REFERENCES `vehicles` (`id`) ON DELETE CASCADE,
  CONSTRAINT `vehicle_images_chk_1` CHECK ((`sort_order` between 1 and 5))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `rentals` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `rental_code` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `customer_id` int unsigned NOT NULL,
  `vehicle_id` int unsigned NOT NULL,
  `pickup_time` datetime NOT NULL,
  `dropoff_time` datetime NOT NULL,
  `pickup_location` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `note` varchar(300) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `daily_price` int unsigned NOT NULL,
  `rental_days` int unsigned NOT NULL,
  `total_amount` bigint unsigned NOT NULL,
  `late_fee` bigint unsigned NOT NULL DEFAULT 0,
  `status` enum('pending','active','completed','cancelled') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pending',
  `cancelled_at` datetime DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `rental_code` (`rental_code`),
  KEY `fk_rentals_customer` (`customer_id`),
  KEY `idx_vehicle_schedule` (`vehicle_id`,`status`,`pickup_time`,`dropoff_time`),
  CONSTRAINT `fk_rentals_customer` FOREIGN KEY (`customer_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_rentals_vehicle` FOREIGN KEY (`vehicle_id`) REFERENCES `vehicles` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `rentals_chk_1` CHECK ((`dropoff_time` > `pickup_time`)),
  CONSTRAINT `rentals_chk_2` CHECK ((`daily_price` > 0)),
  CONSTRAINT `rentals_chk_3` CHECK ((`rental_days` > 0)),
  CONSTRAINT `rentals_chk_4` CHECK ((`total_amount` = (`rental_days` * `daily_price`)))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `rental_inspections` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `rental_id` int unsigned NOT NULL,
  `staff_id` int unsigned NOT NULL,
  `inspection_type` enum('handover','return') COLLATE utf8mb4_unicode_ci NOT NULL,
  `inspection_time` datetime NOT NULL,
  `km` int unsigned NOT NULL,
  `vehicle_condition` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `needs_maintenance` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `rental_id` (`rental_id`,`inspection_type`),
  KEY `fk_inspections_staff` (`staff_id`),
  CONSTRAINT `fk_inspections_rental` FOREIGN KEY (`rental_id`) REFERENCES `rentals` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_inspections_staff` FOREIGN KEY (`staff_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

