<?php
// get_products.php
header('Content-Type: application/json; charset=utf-8');
require_once 'db_connect.php';

// เขียนคำสั่ง SQL ดึงข้อมูลสินค้า
$sql = "SELECT * FROM product_type";

// รันคำสั่ง Query
$result = $conn->query($sql);

if ($result) {
    $productTypes = [];

    // วนลูปดึงข้อมูลทีละแถวแบบ Associative Array
    while ($row = $result->fetch_assoc()) {
        // แปลงชนิดข้อมูลตัวเลขให้ถูกต้อง
        $productTypes[] = $row;
    }

    // ส่งข้อมูลออกไปเป็น JSON
    echo json_encode($productTypes, JSON_UNESCAPED_UNICODE);

    // คืนหน่วยความจำผลลัพธ์
    $result->free();
} else {
    http_response_code(500);
    echo json_encode(['error' => 'ดึงข้อมูลผิดพลาด: ' . $conn->error]);
}

// ปิดการเชื่อมต่อฐานข้อมูล
$conn->close();
