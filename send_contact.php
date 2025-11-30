<?php
header("Content-Type: application/json");


if (!isset($_POST['name']) || !isset($_POST['email']) || !isset($_POST['message'])) {
    echo json_encode(["status" => "error", "msg" => "Faltan datos"]);
    exit;
}

$name = htmlspecialchars($_POST['name']);
$email = htmlspecialchars($_POST['email']);
$message = htmlspecialchars($_POST['message']);


$to = "diegotemplis23@gmail.com"; 

$subject = "Nuevo mensaje desde AdoptaPet";
$body = "
Nombre: $name
Correo: $email

Mensaje:
$message
";

$headers = "From: $email\r\n" .
           "Reply-To: $email\r\n" .
           "X-Mailer: PHP/" . phpversion();

// Enviar correo
if (mail($to, $subject, $body, $headers)) {
    echo json_encode(["status" => "success", "msg" => "Mensaje enviado con éxito"]);
} else {
    echo json_encode(["status" => "error", "msg" => "Error al enviar el mensaje"]);
}
?>
