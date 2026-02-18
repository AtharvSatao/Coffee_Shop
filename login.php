<?php
$host = "localhost";
$user = "root";
$password = "";
$dbname = "brewhaven";

$conn = new mysqli($host, $user, $password, $dbname);
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}

$user_input = $_POST['user'];
$password_input = $_POST['password'];

$sql = "SELECT * FROM users WHERE username = ? OR email = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ss", $user_input, $user_input);
$stmt->execute();
$result = $stmt->get_result();
$row = $result->fetch_assoc();

if ($row && password_verify($password_input, $row['password'])) {
  echo "success";
} else {
  echo "invalid";
}
?>
