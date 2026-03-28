<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Configurações do Banco de Dados
$host = 'localhost';
$dbname = 'SEU_BANCO_DE_DADOS';
$user = 'SEU_USUARIO';
$pass = 'SUA_SENHA';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database connection failed']);
    exit();
}

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['email'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Email is required']);
    exit();
}

$email = $data['email'];

$stmt = $pdo->prepare("SELECT * FROM users WHERE email = ? AND access_status = 'active'");
$stmt->execute([$email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if ($user) {
    echo json_encode([
        'success' => true,
        'user' => [
            'email' => $user['email'],
            'purchase_date' => $user['purchase_date']
        ]
    ]);
} else {
    http_response_code(401);
    echo json_encode(['error' => 'Acesso negado. E-mail não encontrado ou compra não aprovada.']);
}
?>
