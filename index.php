<?php
$lang = substr($_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? '', 0, 2);
switch ($lang){
    case "nl":
        header('Location: /nl/');
        break;
    case "af":
        header('Location: /af/');
        break;
    case "en":
        header('Location: /en/');
        break;
    case "es":
        header('Location: /es/');
        break;
    default:
        header('Location: /nl/');
        break;
}
?>
<!DOCTYPE html>
<html lang="nl">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>Geoffrey De Belie</title>
	<link rel="icon" href="/favicon.ico" sizes="32x32">
	<link rel="icon" href="/favicon.svg" type="image/svg+xml">
	<link rel="apple-touch-icon" href="/apple-touch-icon.png">
	<link rel="stylesheet" href="/css/fancy.css?v=20261129">
</head>
<body>
	<div id="content" class="container">
		<h1>Geoffrey De Belie</h1>
		<p class="page-lead">Kies je taal. Choose your language. Elige tu idioma. Kies jou taal.</p>
		<div class="lang-choice">
			<a href="/nl/">Nederlands <span>nl</span></a>
			<a href="/en/">English <span>en</span></a>
			<a href="/es/">Español <span>es</span></a>
			<a href="/af/">Afrikaans <span>af</span></a>
		</div>
	</div>
</body>
</html>
