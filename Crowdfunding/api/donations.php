<?php

// Database configuration
$servername = 'localhost';
$username = 'root';
$password = '';
$database = 'crowdfunding';

// Create database connection
$conn = new mysqli($servername, $username, $password, $database);

// Check connection
if ($conn->connect_error) {
    die('Connection failed: ' . $conn->connect_error);
}

// Get form data
$campaign_id = $_POST['campaign_id'];
$amount = $_POST['amount'];
$first_name = $_POST['first_name'];
$last_name = $_POST['last_name'];
$email = $_POST['email'];
$phone = $_POST['phone'];
$country = $_POST['country'];
$message = $_POST['message'];
$anonymous = isset($_POST['anonymous']) ? 1 : 0;
$payment_method = $_POST['payment_method'];
$cover_fee = isset($_POST['cover_fee']) ? 1 : 0;

// Generate a unique transaction ID
$transaction_id = 'TRX' . strtoupper(uniqid());

// Insert donation into database
$sql = "INSERT INTO donations (campaign_id, amount, first_name, last_name, email, phone, country, message, anonymous, payment_method, transaction_id, status) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);

if (!$stmt) {
    die("SQL Error: " . $conn->error);
}
$stmt->bind_param("idssssssssss", $campaign_id, $amount, $first_name, $last_name, $email, $phone, $country, $message, $anonymous, $payment_method, $transaction_id, $status);


if ($stmt->execute()) {
    echo "<script>alert('Donations successfully!'); window.location.href='../index.html';</script>";
} else {
    echo json_encode([ 'status' => 'error', 'message' => 'Donation failed: ' . $conn->error ]);
}

$stmt->close();
$conn->close();
?>
