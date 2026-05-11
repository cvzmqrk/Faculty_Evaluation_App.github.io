<?php
// ============================================================
//  FPES — POST /api/logout.php  (requires valid JWT)
// ============================================================
require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/jwt.php';
require_once __DIR__ . '/auth_middleware.php';

setCorsHeaders();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    badRequest('Method not allowed. Use POST.');
}

$user = requireAuth(); // validates token

// Extract raw token again to blacklist it
$authHeader = $_SERVER['HTTP_AUTHORIZATION'] ?? getallheaders()['Authorization'] ?? '';
preg_match('/Bearer\s+(.+)/i', $authHeader, $m);
$token = $m[1] ?? '';

$jti = JWT::getJti($token);
if ($jti) {
    $pdo  = getDB();
    $exp  = date('Y-m-d H:i:s', time() + JWT_EXPIRY);
    $stmt = $pdo->prepare(
        'INSERT IGNORE INTO token_blacklist (jti, user_id, expires_at) VALUES (?,?,?)'
    );
    $stmt->execute([$jti, $user['user_id'], $exp]);
    logActivity($pdo, $user['user_id'], 'LOGOUT');
}

ok('Logged out successfully.');
