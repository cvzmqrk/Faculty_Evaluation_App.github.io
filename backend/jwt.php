<?php
// ============================================================
//  FPES — Minimal JWT (HS256) — no external library needed
// ============================================================
require_once __DIR__ . '/config.php';

class JWT {

    // ── Encode ───────────────────────────────────────────────
    public static function encode(array $payload): string {
        $payload['iss'] = JWT_ISSUER;
        $payload['iat'] = time();
        $payload['exp'] = time() + JWT_EXPIRY;
        $payload['jti'] = bin2hex(random_bytes(16)); // unique token ID

        $header  = self::b64url(json_encode(['alg' => 'HS256', 'typ' => 'JWT']));
        $body    = self::b64url(json_encode($payload));
        $sig     = self::b64url(hash_hmac('sha256', "$header.$body", JWT_SECRET, true));

        return "$header.$body.$sig";
    }

    // ── Decode & verify ──────────────────────────────────────
    public static function decode(string $token): ?array {
        $parts = explode('.', $token);
        if (count($parts) !== 3) return null;

        [$header, $body, $sig] = $parts;
        $expected = self::b64url(hash_hmac('sha256', "$header.$body", JWT_SECRET, true));

        if (!hash_equals($expected, $sig)) return null;

        $payload = json_decode(self::b64urlDecode($body), true);
        if (!is_array($payload))                       return null;
        if (($payload['exp'] ?? 0) < time())           return null;
        if (($payload['iss'] ?? '') !== JWT_ISSUER)    return null;

        return $payload;
    }

    // ── Extract JTI without full verify (for blacklist check) ─
    public static function getJti(string $token): ?string {
        $parts = explode('.', $token);
        if (count($parts) !== 3) return null;
        $payload = json_decode(self::b64urlDecode($parts[1]), true);
        return $payload['jti'] ?? null;
    }

    private static function b64url(string $data): string {
        return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
    }

    private static function b64urlDecode(string $data): string {
        return base64_decode(strtr($data, '-_', '+/') . str_repeat('=', (4 - strlen($data) % 4) % 4));
    }
}
