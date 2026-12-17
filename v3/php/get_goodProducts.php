<?php
// get_products.php
header('Content-Type: application/json; charset=utf-8');
require_once 'db_connect.php';

// เขียนคำสั่ง SQL ดึงข้อมูลสินค้าขายดี
$sql = "SELECT A.Product_id, B.Product_name, B.Product_price, B.Product_picture, SUM(A.Product_num) AS Product_total FROM order_detail A INNER JOIN product B WHERE (A.Product_id = B.Product_id) GROUP BY A.Product_id Order by SUM(A.Product_num) DESC LIMIT 5";

// รันคำสั่ง Query
$result = $conn->query($sql);

if ($result) {
    $goodproducts = [];

    // วนลูปดึงข้อมูลทีละแถวแบบ Associative Array
    while ($row = $result->fetch_assoc()) {
        // แปลงชนิดข้อมูลตัวเลขให้ถูกต้อง
        $row['Product_price']   = (float)$row['Product_price'];
        $row['Product_total']   = (int)$row['Product_total'];
        $goodproducts[] = $row;
    }

    // ส่งข้อมูลออกไปเป็น JSON
    echo json_encode($goodproducts, JSON_UNESCAPED_UNICODE);

    // คืนหน่วยความจำผลลัพธ์
    $result->free();
} else {
    http_response_code(500);
    echo json_encode(['error' => 'ดึงข้อมูลผิดพลาด: ' . $conn->error]);
}

// ปิดการเชื่อมต่อฐานข้อมูล
$conn->close();
