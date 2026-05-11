<?php
// ============================================================
//  FPES — GET /api/users.php  (Admin only)
//  Returns paginated list of all users
// ============================================================
require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/auth_middleware.php';

setCorsHeaders();

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    badRequest('Method not allowed. Use GET.');
}

requireAuth(['admin']);

$pdo    = getDB();
$page   = max(1, (int)($_GET['page']  ?? 1));
$limit  = min(50, max(1, (int)($_GET['limit'] ?? 20)));
$offset = ($page - 1) * $limit;
$role   = $_GET['role'] ?? '';

$where = $role ? 'WHERE r.name = :role' : '';
$params = $role ? [':role' => $role] : [];

$countStmt = $pdo->prepare("SELECT COUNT(*) FROM users u JOIN roles r ON r.id = u.role_id $where");
$countStmt->execute($params);
$total = (int)$countStmt->fetchColumn();

$stmt = $pdo->prepare(
    "SELECT u.id, u.first_name, u.last_name, u.email,
            u.department, u.position, u.employee_id,
            u.student_id, u.is_active, u.created_at,
            r.name AS role, r.label AS role_label
     FROM users u
     JOIN roles r ON r.id = u.role_id
     $where
     ORDER BY u.created_at DESC
     LIMIT :limit OFFSET :offset"
);
if ($role) $stmt->bindValue(':role', $role);
$stmt->bindValue(':limit',  $limit,  PDO::PARAM_INT);
$stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
$stmt->execute();
$users = $stmt->fetchAll();

ok('Users retrieved.', [
    'users'      => $users,
    'pagination' => [
        'total'       => $total,
        'page'        => $page,
        'limit'       => $limit,
        'total_pages' => (int)ceil($total / $limit),
    ]
]);
