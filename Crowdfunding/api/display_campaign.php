<?php

$servername = "localhost";
$username = "root"; // Change if needed
$password = ""; // Change if needed
$database = "crowdfunding"; // Change to your database name

$conn = mysqli_connect($servername, $username, $password, $database);

if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}

$query = "SELECT * FROM campaigns ORDER BY created_at DESC LIMIT 1"; // Fetch the latest campaign
$result = mysqli_query($conn, $query);

if ($row = mysqli_fetch_assoc($result)) {
    echo json_encode([
        "title" => $row["title"],
        "category" => $row["category"],
        "location" => $row["location"],
        "tagline" => $row["tagline"],
        "goal" => $row["funding_goal"],
        "deadline" => $row["deadline"],
        "image" => $row["image"]
    ]);
} else {
    echo json_encode(["error" => "No campaigns found"]);
}
?>
