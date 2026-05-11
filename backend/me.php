<?php
// ============================================================
//  FPES — GET /api/me.php  — returns logged-in user profile
// ============================================================
require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/auth_middleware.php';

setCorsHeaders();

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    badRequest('Method not allowed. Use GET.');
}

$payload = requireAuth();

$pdo  = getDB();
$stmt = $pdo->prepare(
    'SELECT u.id, u.first_name, u.last_name, u.email,
            u.department, u.position, u.avatar_url,
            u.employee_id, u.student_id, u.created_at,
            r.name AS role, r.label AS role_label
     FROM users u
     JOIN roles r ON r.id = u.role_id
     WHERE u.id = ? AND u.is_active = 1
     LIMIT 1'
);
$stmt->execute([$payload['user_id']]);
$user = $stmt->fetch();

if (!$user) notFound('User not found or deactivated.');

ok('Profile retrieved.', ['user' => $user]);
