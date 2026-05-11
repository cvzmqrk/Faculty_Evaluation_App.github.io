<?php
// ============================================================
//  FPES — Auth Middleware
//  Usage: $user = requireAuth();          // any role
//         $user = requireAuth(['admin']);  // specific roles
// ============================================================
require_once __DIR__ . '/jwt.php';
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/helpers.php';

function requireAuth(array $allowedRoles = []): array {
    $authHeader = $_SERVER['HTTP_AUTHORIZATION']
        ?? $_SERVER['HTTP_AUTHORIZATION']
        ?? getallheaders()['Authorization']
        ?? '';

    if (!preg_match('/Bearer\s+(.+)/i', $authHeader, $m)) {
        unauthorized('No token provided.');
    }

    $token   = $m[1];
    $payload = JWT::decode($token);

    if (!$payload) {
        unauthorized('Token is invalid or expired.');
    }

    // Check blacklist (logout)
    $pdo  = getDB();
    $stmt = $pdo->prepare('SELECT id FROM token_blacklist WHERE jti = ? AND expires_at > NOW()');
    $stmt->execute([$payload['jti']]);
    if ($stmt->fetch()) {
        unauthorized('Token has been revoked.');
    }

    // Role guard
    if (!empty($allowedRoles) && !in_array($payload['role'], $allowedRoles, true)) {
        forbidden('You do not have permission to access this resource.');
    }

    return $payload; // returns decoded JWT payload: {user_id, email, role, ...}
}
