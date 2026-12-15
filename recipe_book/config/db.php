
<?php

$database_url = getenv("DATABASE_URL");

if (!$database_url) {
    die("Database URL not configured.");
}

$db = parse_url($database_url);

$host = $db["host"];
$port = $db["port"] ?? 3306;
$username = rawurldecode($db["user"]);
$password = rawurldecode($db["pass"]);
$database = ltrim($db["path"], "/");

$conn = new mysqli(
    $host,
    $username,
    $password,
    $database,
    $port
);

if ($conn->connect_error) {
    die("Database connection failed.");
}

$conn->set_charset("utf8mb4");

?>
