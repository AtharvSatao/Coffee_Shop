<?php
session_start();

$host = "localhost";
$user = "root";
$password = "";
$dbname = "coffee_shop";

$conn = new mysqli($host, $user, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Registration
if (isset($_POST['reg_submit'])) {
    $name = trim($_POST['username']);
    $email = trim($_POST['email']);
    $rawpassword = $_POST['password']; // Plain password

    // Check if user or email already exists
    $check = $conn->prepare("SELECT id FROM users WHERE username=? OR email=?");
    $check->bind_param("ss", $name, $email);
    $check->execute();
    $check->store_result();

    if ($check->num_rows > 0) {
        echo "<script>alert('Username or email already exists!'); window.history.back();</script>";
    } else {
        $stmt = $conn->prepare("INSERT INTO users (username, email, password) VALUES (?, ?, ?)");
        $stmt->bind_param("sss", $name, $email, $rawpassword);
        if ($stmt->execute()) {
            echo "<script>alert('Registration successful! Please login.'); window.location.href='register.html';</script>";
        } else {
            echo "<script>alert('Error: " . $stmt->error . "'); window.history.back();</script>";
        }
        $stmt->close();
    }
    $check->close();
}

// Login
if (isset($_POST['login_submit'])) {
    $userinput = $_POST['login_user'];
    $passwordinput = $_POST['login_pass'];

    $sql = "SELECT * FROM users WHERE (username=? OR email=?) AND password=?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("sss", $userinput, $userinput, $passwordinput);
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();

    if ($row) {
        $_SESSION['loggedin'] = true;
        $_SESSION['username'] = $row['username'];
        echo "<script>alert('Login successful!'); window.location.href='index.html';</script>";
    } else {
        echo "<script>alert('Invalid credentials!'); window.history.back();</script>";
    }
    $stmt->close();
}

$conn->close();
?>


<?php
session_start();
if (!isset($_SESSION['loggedin'])) {
    header("Location: register.html");
    exit();
}
?>
