<?php
session_start();
header('Content-Type: application/json');
if (isset($_SESSION['usuario_id'])) {
    echo json_encode([
        "logged_in" => true,
        "nombre" => $_SESSION['usuario_nombre']
    ]);
} else {
    echo json_encode(["logged_in" => false]);
}
?>