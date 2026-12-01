<?php
$host           = "localhost";
$database_name  = "SEStoreDB_5672304";
$username       = "std68104";
$password       = "pro68104";


$conn = new mysqli($host, $username, $password, $database_name);

if ($conn->connect_error) {
    header("content-type: application/json:charset=utf-8");
    echo json_encode(['error' => 'เชื่อมต่อฐานข้อมูลล้มเหลว', $conn->connect_error]);
    exit;
}

$conn->set_charset("utf8mb4");
