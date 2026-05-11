<?php
// ============================================================
//  FPES — POST /api/register.php
//  Admin-only: creates faculty, student, peer accounts
// ============================================================
require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/auth_middleware.php';

setCorsHeaders();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    badRequest('Method not allowed. Use POST.');
}

$caller = requireAuth(['admin']); // only admins can create accounts

$input = getJsonInput();

$required = ['first_name','last_name','email','password','role'];
foreach ($required as $field) {
    if (empty($input[$field])) {
        badRequest("Field '$field' is required.");
    }
}

$firstName  = sanitize($input['first_name']);
$lastName   = sanitize($input['last_name']);
$email      = strtolower(trim($input['email']));
$password   = $input['password'];
$roleName   = $input['role'];
$department = sanitize($input['department'] ?? '');
$position   = sanitize($input['position']   ?? '');
$employeeId = sanitize($input['employee_id'] ?? '');
$studentId  = sanitize($input['student_id']  ?? '');

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    badRequest('Invalid email format.');
}
if (strlen($password) < 8) {
    badRequest('Password must be at least 8 characters.');
}

$validRoles = ['admin','faculty','student','peer'];
if (!in_array($roleName, $validRoles, true)) {
    badRequest('Invalid role. Must be: admin, faculty, student, or peer.');
}

$pdo = getDB();

// Check duplicate email
$stmt = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
$stmt->execute([$email]);
if ($stmt->fetch()) {
    badRequest('An account with this email already exists.');
}

// Get role ID
$stmt = $pdo->prepare('SELECT id FROM roles WHERE name = ? LIMIT 1');
$stmt->execute([$roleName]);
$role = $stmt->fetch();
if (!$role) serverError('Role not found in database.');

$hash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);

$stmt = $pdo->prepare(
    'INSERT INTO users
       (role_id, first_name, last_name, email, password_hash,
        department, position, employee_id, student_id)
     VALUES (?,?,?,?,?,?,?,?,?)'
);
$stmt->execute([
    $role['id'], $firstName, $lastName, $email, $hash,
    $department ?: null, $position ?: null,
    $employeeId ?: null, $studentId ?: null,
]);

$newId = (int)$pdo->lastInsertId();
logActivity($pdo, $caller['user_id'], 'CREATE_USER', "Created user #$newId ($email)");

created('Account created successfully.', ['user_id' => $newId]);
