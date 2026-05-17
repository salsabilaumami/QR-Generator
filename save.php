<?php
include 'config.php';

$type = $_POST['type'] ?? null;
$final_string = $_POST['final_string'] ?? null;
$subject = $_POST['subject'] ?? null;
$wa = $_POST['wa_number'] ?? null;
$amount = $_POST['amount'] ?? 0;

if (!$type || !$final_string) {
    http_response_code(400);
    die('Error: Type dan final_string wajib diisi');
}

$allowed_types = ['URL', 'TEXT', 'EMAIL', 'WHATSAPP', 'PAYMENT'];
if (!in_array($type, $allowed_types)) {
    http_response_code(400);
    die('Error: Type tidak valid');
}

if (!is_numeric($amount)) {
    $amount = 0;
}

$stmt = $conn->prepare("INSERT INTO qrcodes (qr_type, main_content, email_subject, wa_number, payment_amount) 
                        VALUES (?, ?, ?, ?, ?)");

if (!$stmt) {
    http_response_code(500);
    die('Error: ' . $conn->error);
}

$stmt->bind_param("ssssi", $type, $final_string, $subject, $wa, $amount);

if ($stmt->execute()) {
    echo "✅ QR Code berhasil disimpan ke database!";
    header("Location: index.php?status=success");
    exit;
} else {
    http_response_code(500);
    die('Error: Gagal menyimpan data - ' . $stmt->error);
}

$stmt->close();
$conn->close();
?>
