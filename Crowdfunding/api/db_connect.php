<?php
// Database connection parameters
$servername = "localhost";
$username = "root"; // Change if using a different MySQL username
$password = ""; // Change if using a password
$dbname = "crowdfunding";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
