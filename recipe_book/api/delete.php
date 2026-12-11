
<?php

header("Content-Type: application/json");

require_once "../config/db.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = filter_var($data["id"] ?? null, FILTER_VALIDATE_INT);

if (!$id) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Invalid recipe ID."]);
    exit;
}

$stmt = $conn->prepare("DELETE FROM recipes WHERE id = ?");

$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    if ($stmt->affected_rows > 0) {
        echo json_encode(["success" => true, "message" => "Recipe deleted successfully."]);
    } else {
        http_response_code(404);
        echo json_encode(["success" => false, "message" => "Recipe not found."]);
    }
} else {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Unable to delete recipe."]);
}

$stmt->close();
$conn->close();

?>
