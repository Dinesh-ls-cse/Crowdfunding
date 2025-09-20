<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "crowdfunding";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

if (isset($_GET['id'])) {
    $id = $_GET['id'];
    $sql = "SELECT * FROM campaigns WHERE id = $id";
    $result = $conn->query($sql);

    if ($result->num_rows > 0) {
        $campaign = $result->fetch_assoc();
    } else {
        echo "Campaign not found.";
        exit;
    }
} else {
    echo "Invalid request.";
    exit;
}

$conn->close();
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <title><?php echo $campaign['title']; ?> - FundRaiser</title>
</head>
<body>
    <h1><?php echo $campaign['title']; ?></h1>
    <img src="uploads/<?php echo $campaign['image']; ?>" alt="Campaign Image">
    <p><strong>Category:</strong> <?php echo $campaign['category']; ?></p>
    <p><strong>Location:</strong> <?php echo $campaign['location']; ?></p>
    <p><strong>Tagline:</strong> <?php echo $campaign['tagline']; ?></p>
    <p><strong>Description:</strong> <?php echo $campaign['description']; ?></p>
    <p><strong>Funding Goal:</strong> $<?php echo $campaign['funding_goal']; ?></p>
    <p><strong>Deadline:</strong> <?php echo $campaign['deadline']; ?></p>
</body>
</html>
