
<?php

header("Content-Type: application/json");

require_once "../config/db.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = filter_var($data["id"] ?? null, FILTER_VALIDATE_INT);

if (
    !$id ||
    !is_array($data) ||
    empty(trim($data["recipe_name"] ?? "")) ||
    empty(trim($data["category"] ?? "")) ||
    empty(trim($data["ingredients"] ?? "")) ||
    empty(trim($data["instructions"] ?? ""))
) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Invalid or incomplete recipe information."]);
    exit;
}

$recipe_name = trim($data["recipe_name"]);
$category = trim($data["category"]);
$ingredients = trim($data["ingredients"]);
$photo_url = trim($data["photo_url"] ?? "");
$instructions = trim($data["instructions"]);

$stmt = $conn->prepare(
    "UPDATE recipes
     SET recipe_name = ?, category = ?, ingredients = ?,
         photo_url = ?, instructions = ?
     WHERE id = ?"
);

$stmt->bind_param(
    "sssssi",
    $recipe_name,
    $category,
    $ingredients,
    $photo_url,
    $instructions,
    $id
);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Recipe updated successfully."]);
} else {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Unable to update recipe."]);
}

$stmt->close();
$conn->close();

?>
