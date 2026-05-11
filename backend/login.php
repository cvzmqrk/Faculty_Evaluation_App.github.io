<?php
// ============================================================
//  FPES — POST /api/login.php
// ============================================================
require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/jwt.php';

setCorsHeaders();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    badRequest('Method not allowed. Use POST.');
}

$input = getJsonInput();
$email    = trim($input['email']    ?? '');
$password = trim($input['password'] ?? '');

if (!$email || !$password) {
    badRequest('Email and password are required.');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    badRequest('Invalid email format.');
}

$pdo  = getDB();
$stmt = $pdo->prepare(
    'SELECT u.id, u.first_name, u.last_name, u.email,
            u.password_hash, u.is_active, u.department,
            u.position, u.avatar_url, u.employee_id, u.student_id,
            r.name AS role, r.label AS role_label
     FROM users u
     JOIN roles r ON r.id = u.role_id
     WHERE u.email = ?
     LIMIT 1'
);
$stmt->execute([$email]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, $user['password_hash'])) {
    logActivity($pdo, null, 'LOGIN_FAILED', "Attempted email: $email");
    unauthorized('Invalid email or password.');
}

if (!$user['is_active']) {
    forbidden('Your account has been deactivated. Contact the administrator.');
}

// Build JWT
$token = JWT::encode([
    'user_id'    => (int)$user['id'],
    'email'      => $user['email'],
    'role'       => $user['role'],
    'first_name' => $user['first_name'],
    'last_name'  => $user['last_name'],
]);

logActivity($pdo, (int)$user['id'], 'LOGIN_SUCCESS');

ok('Login successful.', [
    'token' => $token,
    'user'  => [
        'id'          => (int)$user['id'],
        'first_name'  => $user['first_name'],
        'last_name'   => $user['last_name'],
        'email'       => $user['email'],
        'role'        => $user['role'],
        'role_label'  => $user['role_label'],
        'department'  => $user['department'],
        'position'    => $user['position'],
        'avatar_url'  => $user['avatar_url'],
        'employee_id' => $user['employee_id'],
        'student_id'  => $user['student_id'],
    ]
]);
