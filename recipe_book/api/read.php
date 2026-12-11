
<?php

header("Content-Type: application/json");

require_once "../config/db.php";

$sql = "SELECT * FROM recipes ORDER BY id DESC";

$result = $conn->query($sql);

$recipes = [];

while ($row = $result->fetch_assoc()) {
    $recipes[] = $row;
}

echo json_encode($recipes);

$conn->close();

?>
