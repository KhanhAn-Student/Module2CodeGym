<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

require_once 'db.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = isset($_GET['action']) ? $_GET['action'] : 'read';

if ($method === 'OPTIONS') {
    exit(0);
}

switch ($action) {
    case 'read':
        $sql = "SELECT * FROM products ORDER BY id DESC";
        $result = $conn->query($sql);
        $products = [];
        if ($result->num_rows > 0) {
            while($row = $result->fetch_assoc()) {
                $products[] = $row;
            }
        }
        echo json_encode($products);
        break;

    case 'create':
        $data = json_decode(file_get_contents("php://input"), true);
        if ($data && isset($data['name'], $data['price'])) {
            $stmt = $conn->prepare("INSERT INTO products (name, description, price) VALUES (?, ?, ?)");
            if ($stmt === false) {
                http_response_code(500);
                echo json_encode(['error' => 'Prepare failed: ' . $conn->error]);
                break;
            }
            // s = string, s = string, d = double/decimal
            $stmt->bind_param("ssd", $data['name'], $data['description'], $data['price']);
            
            if ($stmt->execute()) {
                echo json_encode(['message' => 'Product created', 'id' => $conn->insert_id]);
            } else {
                http_response_code(500);
                echo json_encode(['error' => 'Execute failed: ' . $stmt->error]);
            }
            $stmt->close();
        } else {
            http_response_code(400);
            echo json_encode(['error' => 'Invalid data']);
        }
        break;

    case 'update':
        $data = json_decode(file_get_contents("php://input"), true);
        if ($data && isset($data['id'], $data['name'], $data['price'])) {
            $stmt = $conn->prepare("UPDATE products SET name = ?, description = ?, price = ? WHERE id = ?");
            if ($stmt === false) {
                http_response_code(500);
                echo json_encode(['error' => 'Prepare failed: ' . $conn->error]);
                break;
            }
            // s = string, s = string, d = double, i = integer
            $stmt->bind_param("ssdi", $data['name'], $data['description'], $data['price'], $data['id']);
            
            if ($stmt->execute()) {
                echo json_encode(['message' => 'Product updated']);
            } else {
                http_response_code(500);
                echo json_encode(['error' => 'Execute failed: ' . $stmt->error]);
            }
            $stmt->close();
        } else {
            http_response_code(400);
            echo json_encode(['error' => 'Invalid data']);
        }
        break;

    case 'delete':
        $data = json_decode(file_get_contents("php://input"), true);
        if ($data && isset($data['id'])) {
            $stmt = $conn->prepare("DELETE FROM products WHERE id = ?");
            if ($stmt === false) {
                http_response_code(500);
                echo json_encode(['error' => 'Prepare failed: ' . $conn->error]);
                break;
            }
            // i = integer
            $stmt->bind_param("i", $data['id']);
            
            if ($stmt->execute()) {
                echo json_encode(['message' => 'Product deleted']);
            } else {
                http_response_code(500);
                echo json_encode(['error' => 'Execute failed: ' . $stmt->error]);
            }
            $stmt->close();
        } else {
            http_response_code(400);
            echo json_encode(['error' => 'Invalid data']);
        }
        break;

    default:
        http_response_code(404);
        echo json_encode(['error' => 'Action not found']);
        break;
}

$conn->close();
?>
