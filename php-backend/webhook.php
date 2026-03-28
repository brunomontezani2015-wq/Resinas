<?php
// webhook.php
// Endpoint PHP para receber o webhook da Wiapy

header('Content-Type: application/json');

// ============================================================================
// CONFIGURAÇÕES DO BANCO DE DADOS
// ============================================================================
$host = 'localhost';
$dbname = 'meu_banco';
$user = 'usuario';
$pass = 'senha';

// Token de segurança da Wiapy (se houver)
$wiapy_secret = 'SEU_TOKEN_SECRETO_WIAPY';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    http_response_code(500);
    die(json_encode(['error' => 'Erro de conexão com o banco de dados']));
}

// ============================================================================
// RECEBIMENTO E VALIDAÇÃO DOS DADOS
// ============================================================================
$payload = file_get_contents('php://input');
$data = json_decode($payload, true);

// Validação de segurança (Exemplo de header de autorização da Wiapy)
$headers = getallheaders();
$token = isset($headers['Authorization']) ? str_replace('Bearer ', '', $headers['Authorization']) : '';

// Descomente a linha abaixo se a Wiapy enviar um token de autorização
/*
if ($token !== $wiapy_secret) {
    http_response_code(401);
    die(json_encode(['error' => 'Não autorizado']));
}
*/

if (!$data || !isset($data['email']) || !isset($data['status'])) {
    http_response_code(400);
    die(json_encode(['error' => 'Dados inválidos']));
}

// Verifica se a compra foi aprovada
if ($data['status'] !== 'approved') {
    die(json_encode(['message' => 'Ignorado: Compra não aprovada']));
}

$email = trim($data['email']);
$purchase_date = isset($data['created_at']) ? $data['created_at'] : date('Y-m-d H:i:s');

// ============================================================================
// LÓGICA DE ACESSO VITALÍCIO
// ============================================================================
// Insere ou atualiza o usuário. Se ele já existir, apenas atualiza a data da compra.
$stmt = $pdo->prepare("
    INSERT INTO users (email, purchase_date, access_status)
    VALUES (:email, :purchase_date, 'active')
    ON DUPLICATE KEY UPDATE 
    purchase_date = :purchase_date,
    access_status = 'active'
");

try {
    $stmt->execute([
        ':email' => $email,
        ':purchase_date' => $purchase_date
    ]);
    echo json_encode(['success' => true, 'message' => 'Usuário registrado/atualizado com sucesso']);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Erro ao salvar no banco de dados']);
}
?>
