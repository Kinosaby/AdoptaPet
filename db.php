<?php
// db.php
$servername = "localhost";
$username = "root"; // Por defecto en XAMPP es root
$password = "";     // Por defecto en XAMPP está vacío
$dbname = "adopta_pet_db";

// Crear conexión
$conn = new mysqli($servername, $username, $password, $dbname);

// Verificar conexión
if ($conn->connect_error) {
    die("Conexión fallida: " . $conn->connect_error);
}
?>