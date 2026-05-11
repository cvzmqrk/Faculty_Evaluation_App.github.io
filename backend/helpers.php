<?php
// ============================================================
//  FPES — Shared Helpers: CORS, JSON response, validation
// ============================================================
require_once __DIR__ . '/config.php';

// ── CORS ────────────────────────────────────────────────────
function setCorsHeaders(): void {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '*';
    if (in_array('*', ALLOWED_ORIGINS, true) || in_array($origin, ALLOWED_ORIGINS, true)) {
        header('Access-Control-Allow-Origin: ' . $origin);
    }
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
    header('Access-Control-Max-Age: 86400');
    header('Content-Type: application/json; charset=UTF-8');

    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}

// ── JSON responses ───────────────────────────────────────────
function respond(int $code, bool $success, string $message, array $data = []): void {
    http_response_code($code);
    $payload = ['success' => $success, 'message' => $message];
    if (!empty($data)) $payload = array_merge($payload, $data);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function ok(string $message, array $data = []): void   { respond(200, true,  $message, $data); }
function created(string $message, array $data = []): void { respond(201, true, $message, $data); }
function badRequest(string $message): void             { respond(400, false, $message); }
function unauthorized(string $message = 'Unauthorized'): void { respond(401, false, $message); }
function forbidden(string $message = 'Forbidden'): void       { respond(403, false, $message); }
function notFound(string $message = 'Not found'): void        { respond(404, false, $message); }
function serverError(string $message = 'Server error'): void  { respond(500, false, $message); }

// ── Input helpers ────────────────────────────────────────────
function getJsonInput(): array {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function sanitize(string $value): string {
    return htmlspecialchars(trim($value), ENT_QUOTES, 'UTF-8');
}

// ── Log activity ─────────────────────────────────────────────
function logActivity(PDO $pdo, ?int $userId, string $action, ?string $detail = null): void {
    $ip = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? null;
    $stmt = $pdo->prepare(
        'INSERT INTO activity_logs (user_id, action, detail, ip_address) VALUES (?,?,?,?)'
    );
    $stmt->execute([$userId, $action, $detail, $ip]);
}
