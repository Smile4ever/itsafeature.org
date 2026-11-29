<?php
header('HTTP/1.0 404 Not Found');
#$lang = substr($_SERVER['HTTP_ACCEPT_LANGUAGE'], 0, 2);
$actual_link = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? "https" : "http") . "://$_SERVER[HTTP_HOST]$_SERVER[REQUEST_URI]";

if (strpos($actual_link, '/nl/') !== false) {
	include 'nl/error404.php';
	return;
}

if (strpos($actual_link, '/af/') !== false) {
	include 'af/error404.php';
	return;
}

if (strpos($actual_link, '/en/') !== false) {
	include 'en/error404.php';
	return;
}

include 'nl/error404.php';

?>
