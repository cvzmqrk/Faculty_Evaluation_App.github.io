<?php
// ============================================================
//  FPES — Password Hash Generator (DELETE AFTER USE!)
//  Open in browser: http://localhost/fpes/generate_hash.php
// ============================================================

$passwords = [
    'Admin@1234'    => 'Default admin password',
    'Faculty@1234'  => 'Default faculty password',
    'Student@1234'  => 'Default student password',
    'Peer@1234'     => 'Default peer password',
];
?>
<!DOCTYPE html>
<html>
<head>
  <title>FPES Hash Generator</title>
  <style>
    body { font-family: monospace; padding: 32px; background: #f5f5f5; }
    h1 { color: #C41E3A; }
    .card { background: white; border-radius: 8px; padding: 24px; margin-bottom: 16px; box-shadow: 0 2px 8px rgba(0,0,0,.1); }
    code { background: #eee; padding: 4px 8px; border-radius: 4px; font-size: 13px; word-break: break-all; }
    .warn { background: #fff3cd; border: 1px solid #ffc107; border-radius: 6px; padding: 12px 16px; margin-bottom: 24px; color: #856404; }
  </style>
</head>
<body>
<h1>🔐 FPES Password Hash Generator</h1>
<div class="warn">⚠️ <strong>DELETE THIS FILE</strong> after generating hashes. Never leave it on a production server.</div>

<?php foreach ($passwords as $pw => $desc): ?>
<div class="card">
  <strong><?= htmlspecialchars($desc) ?></strong><br>
  Password: <code><?= htmlspecialchars($pw) ?></code><br><br>
  BCrypt Hash:<br>
  <code><?= password_hash($pw, PASSWORD_BCRYPT, ['cost' => 12]) ?></code>
</div>
<?php endforeach; ?>

<hr>
<h2>Custom Password</h2>
<?php
if ($_POST['pw'] ?? false) {
    $custom = $_POST['pw'];
    $hash = password_hash($custom, PASSWORD_BCRYPT, ['cost' => 12]);
    echo "<div class='card'><strong>Custom hash:</strong><br><code>$hash</code></div>";
}
?>
<form method="POST">
  <input name="pw" type="text" placeholder="Enter custom password" style="padding:8px;width:300px;border:1px solid #ccc;border-radius:4px">
  <button type="submit" style="padding:8px 16px;background:#C41E3A;color:white;border:none;border-radius:4px;cursor:pointer">Generate</button>
</form>
</body>
</html>
