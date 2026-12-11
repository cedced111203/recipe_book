
<?php

header("Content-Type: application/json");

require_once "../config/db.php";

$data = json_decode(file_get_contents("php://input"), true);

if (
    !is_array($data) ||
    empty(trim($data["recipe_name"] ?? "")) ||
    empty(trim($data["category"] ?? "")) ||
    empty(trim($data["ingredients"] ?? "")) ||
    empty(trim($data["instructions"] ?? ""))
) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Please complete all required fields."]);
    exit;
}

$recipe_name = trim($data["recipe_name"]);
$category = trim($data["category"]);
$ingredients = trim($data["ingredients"]);
$photo_url = trim($data["photo_url"] ?? "");
$instructions = trim($data["instructions"]);

$stmt = $conn->prepare(
    "INSERT INTO recipes (recipe_name, category, ingredients, photo_url, instructions)
     VALUES (?, ?, ?, ?, ?)"
);

$stmt->bind_param(
    "sssss",
    $recipe_name,
    $category,
    $ingredients,
    $photo_url,
    $instructions
);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Recipe added successfully."]);
} else {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Unable to add recipe."]);
}

$stmt->close();
$conn->close();

?>
