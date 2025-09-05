<?php
// Proxy to external QR code API
header('Content-Type: image/png');
// Allow CORS
header('Access-Control-Allow-Origin: *');
$text = isset($_GET['text']) ? trim($_GET['text']) : '';
if ($text === '') {
    // Output a blank image if no text
    $im = imagecreatetruecolor(300, 300);
    $white = imagecolorallocate($im, 255, 255, 255);
    imagefill($im, 0, 0, $white);
    imagepng($im);
    imagedestroy($im);
    exit;
}
$apiUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' . urlencode($text);
$ch = curl_init($apiUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HEADER, false);
$img = curl_exec($ch);
curl_close($ch);
echo $img;
exit;
