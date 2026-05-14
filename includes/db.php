<?php
// Database Configuration
$host = 'localhost';
$dbname = 'missions_foundation';
$user = 'root';
$pass = ''; // Leave empty for default XAMPP/WAMP

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $pass);
    // Set PDO error mode to exception
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    // Uncomment this in development, hide in production
    // die("Connection failed: " . $e->getMessage());
    
    // Create DB if it doesn't exist (For easier setup)
    try {
        $tempPdo = new PDO("mysql:host=$host;charset=utf8", $user, $pass);
        $tempPdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        $tempPdo->exec("CREATE DATABASE IF NOT EXISTS `$dbname`");
        $tempPdo->exec("USE `$dbname`");
        
        // Create donations table
        $tempPdo->exec("CREATE TABLE IF NOT EXISTS donations (
            id INT AUTO_INCREMENT PRIMARY KEY,
            reference VARCHAR(100) NOT NULL,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(100) NOT NULL,
            phone VARCHAR(20),
            amount DECIMAL(10,2) NOT NULL,
            message TEXT,
            status VARCHAR(20) DEFAULT 'success',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )");
        
        // Re-connect
        $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $pass);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    } catch(PDOException $e) {
        die("Could not create database. Check credentials.");
    }
}
?>
