<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

header("Content-Type: application/json"); // Ensure response is JSON

$servername = "localhost";
$username = "root";
$password = "";
$database = "crowdfunding";

$conn = mysqli_connect($servername, $username, $password, $database);

if (!$conn) {
    die(json_encode(["error" => "Connection failed: " . mysqli_connect_error()]));
}

// Debugging: Log request method
error_log("Request Method: " . $_SERVER["REQUEST_METHOD"]);

if ($_SERVER["REQUEST_METHOD"] == "POST" && !empty($_POST)) {
    $requiredFields = ['campaign_title', 'campaign_category', 'campaign_location', 
                       'campaign_tagline', 'campaign_description', 'funding_goal', 'campaign_deadline'];

    foreach ($requiredFields as $field) {
        if (empty($_POST[$field])) {
            echo json_encode(["error" => "Missing required field: " . $field]);
            exit;
        }
    }

    $title = mysqli_real_escape_string($conn, $_POST['campaign_title']);
    $category = mysqli_real_escape_string($conn, $_POST['campaign_category']);
    $location = mysqli_real_escape_string($conn, $_POST['campaign_location']);
    $tagline = mysqli_real_escape_string($conn, $_POST['campaign_tagline']);
    $description = mysqli_real_escape_string($conn, $_POST['campaign_description']);
    $funding_goal = floatval($_POST['funding_goal']);
    $deadline = mysqli_real_escape_string($conn, $_POST['campaign_deadline']);
    $video_url = !empty($_POST['campaign_video']) ? mysqli_real_escape_string($conn, $_POST['campaign_video']) : null;

    $image_path = "";
    if (!empty($_FILES["campaign_image"]["name"])) {
        $target_dir = "../uploads/";
        if (!file_exists($target_dir)) {
            mkdir($target_dir, 0777, true);
        }

        $image_name = time() . "_" . basename($_FILES["campaign_image"]["name"]);
        $target_file = $target_dir . $image_name;

        $allowed_types = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif'];
        $file_type = mime_content_type($_FILES["campaign_image"]["tmp_name"]);

        if (!in_array($file_type, $allowed_types)) {
            echo json_encode(["error" => "Invalid image format. Allowed formats: JPEG, PNG, JPG, GIF"]);
            exit;
        }

        if (move_uploaded_file($_FILES["campaign_image"]["tmp_name"], $target_file)) {
            $image_path = str_replace("../", "", $target_file);
        } else {
            echo json_encode(["error" => "Failed to upload image"]);
            exit;
        }
    }

    $query = "INSERT INTO campaigns (title, category, location, tagline, description, image, video_url, funding_goal, deadline) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";

    $stmt = $conn->prepare($query);
    if (!$stmt) {
        echo json_encode(["error" => "Database error: " . $conn->error]);
        exit;
    }

    $stmt->bind_param("ssssssdds", $title, $category, $location, $tagline, $description, $image_path, $video_url, $funding_goal, $deadline);

    if ($stmt->execute()) {
        echo json_encode(["success" => true, "message" => "Campaign created successfully!", "redirect" => "index.html"]);
    } else {
        echo json_encode(["success" => false, "message" => "Database error: " . $stmt->error]);
    }
    exit;    

    $stmt->close();
} else {
    echo json_encode(["success" => "Campaign created successfully!"]);
}

$conn->close();
?>
