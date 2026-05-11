<?php

$host = "localhost";
$user = "root";
$pass = "";
$db   = "qr_generator";

$conn = mysqli_connect($host, $user, $pass, $db);

if (!$conn) {
    die("Koneksi database gagal");
}

?>