-- ============================================================
--  FPES — Escuela de Nuestra Señora de La Salette
--  Database Schema
--  Engine: MySQL 8.0+
-- ============================================================

CREATE DATABASE IF NOT EXISTS fpes_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE fpes_db;

-- ------------------------------------------------------------
-- 1. ROLES
-- ------------------------------------------------------------
CREATE TABLE roles (
  id        TINYINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name      VARCHAR(30) NOT NULL UNIQUE,   -- admin | faculty | student | peer
  label     VARCHAR(50) NOT NULL
) ENGINE=InnoDB;

INSERT INTO roles (name, label) VALUES
  ('admin',   'Administrator'),
  ('faculty', 'Faculty Member'),
  ('student', 'Student Evaluator'),
  ('peer',    'Peer Evaluator');

-- ------------------------------------------------------------
-- 2. USERS
-- ------------------------------------------------------------
CREATE TABLE users (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  role_id       TINYINT UNSIGNED NOT NULL,
  employee_id   VARCHAR(30)  DEFAULT NULL UNIQUE,  -- faculty / staff ID
  student_id    VARCHAR(30)  DEFAULT NULL UNIQUE,  -- student ID
  first_name    VARCHAR(60)  NOT NULL,
  last_name     VARCHAR(60)  NOT NULL,
  email         VARCHAR(120) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  department    VARCHAR(100) DEFAULT NULL,
  position      VARCHAR(100) DEFAULT NULL,
  avatar_url    VARCHAR(255) DEFAULT NULL,
  is_active     TINYINT(1)   NOT NULL DEFAULT 1,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_users_role FOREIGN KEY (role_id) REFERENCES roles(id)
) ENGINE=InnoDB;

-- Default admin account  (password: Admin@1234)
INSERT INTO users
  (role_id, employee_id, first_name, last_name, email, password_hash, department, position)
VALUES (
  1, 'EMP-0001', 'System', 'Administrator',
  'admin@lasalette.edu.ph',
  '$2y$12$YourBcryptHashHere',   -- replace with real hash
  'Administration', 'System Admin'
);

-- ------------------------------------------------------------
-- 3. PASSWORD RESET TOKENS
-- ------------------------------------------------------------
CREATE TABLE password_resets (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id    INT UNSIGNED NOT NULL,
  token      VARCHAR(100) NOT NULL UNIQUE,
  expires_at DATETIME     NOT NULL,
  used       TINYINT(1)   NOT NULL DEFAULT 0,
  created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_pr_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- 4. SESSIONS / JWT TOKENS (blacklist for logout)
-- ------------------------------------------------------------
CREATE TABLE token_blacklist (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  jti        VARCHAR(64)  NOT NULL UNIQUE,   -- JWT ID claim
  user_id    INT UNSIGNED NOT NULL,
  expires_at DATETIME     NOT NULL,
  revoked_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_tb_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- 5. ACTIVITY / AUDIT LOG
-- ------------------------------------------------------------
CREATE TABLE activity_logs (
  id         BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id    INT UNSIGNED  DEFAULT NULL,
  action     VARCHAR(80)   NOT NULL,   -- LOGIN_SUCCESS | LOGOUT | LOGIN_FAILED
  detail     TEXT          DEFAULT NULL,
  ip_address VARCHAR(45)   DEFAULT NULL,
  created_at TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_al_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ------------------------------------------------------------
-- INDEXES
-- ------------------------------------------------------------
CREATE INDEX idx_users_email    ON users(email);
CREATE INDEX idx_users_role     ON users(role_id);
CREATE INDEX idx_al_user        ON activity_logs(user_id);
CREATE INDEX idx_al_created     ON activity_logs(created_at);
CREATE INDEX idx_tb_jti         ON token_blacklist(jti);
CREATE INDEX idx_pr_token       ON password_resets(token);
