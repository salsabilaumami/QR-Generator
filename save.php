<?php
$type = $_POST['type'];
$final_string = $_POST['final_string']; 

$subject = $_POST['subject'] ?? null;
$wa = $_POST['wa_number'] ?? null;
$amount = $_POST['amount'] ?? 0;

$sql = "INSERT INTO qrcodes (qr_type, main_content, email_subject, wa_number, payment_amount) 
        VALUES ('$type', '$final_string', '$subject', '$wa', '$amount')";
?>