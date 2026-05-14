<?php
header('Content-Type: application/json');
require_once '../includes/db.php';

// Get POST data
$data = json_decode(file_get_contents("php://input"), true);

if ($data) {
    $reference = $data['reference'] ?? '';
    $amount = $data['amount'] ?? 0;
    $name = $data['name'] ?? '';
    $email = $data['email'] ?? '';
    $phone = $data['phone'] ?? '';
    $message = $data['message'] ?? '';

    if (!empty($reference) && !empty($amount)) {
        try {
            $stmt = $pdo->prepare("INSERT INTO donations (reference, name, email, phone, amount, message) VALUES (?, ?, ?, ?, ?, ?)");
            $stmt->execute([$reference, $name, $email, $phone, $amount, $message]);
            
            echo json_encode(['status' => 'success', 'message' => 'Donation recorded successfully.']);
        } catch (PDOException $e) {
            echo json_encode(['status' => 'error', 'message' => 'Database error: ' . $e->getMessage()]);
        }
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Invalid data.']);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'No data received.']);
}
?>
