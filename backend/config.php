<?php
// ============================================================
//  FPES — Database & App Configuration
// ============================================================

define('DB_HOST',     'localhost');
define('DB_PORT',     '3306');
define('DB_NAME',     'fpes_db');
define('DB_USER',     'root');       // change to your MySQL user
define('DB_PASS',     '');           // change to your MySQL password
define('DB_CHARSET',  'utf8mb4');

// JWT
define('JWT_SECRET',  'MyAppthatimadebymarklestersheesh696969');
define('JWT_ISSUER',  'fpes.lasalette.edu.ph');
define('JWT_EXPIRY',  60 * 60 * 8);   // 8 hours in seconds

// CORS — set to your Expo dev URL or production domain
define('ALLOWED_ORIGINS', [
    'http://localhost:8081',
    'http://localhost:19006',
    'exp://localhost:8081',
    '*'   // remove this in production
]);

// App
define('APP_ENV',  'development');  // 'production' in live
define('APP_NAME', 'FPES La Salette');
