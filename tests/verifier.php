<?php

$html = file_get_contents(__DIR__ . '/../src/index.html');
$css  = file_get_contents(__DIR__ . '/../src/style.css');
$js   = file_get_contents(__DIR__ . '/../src/scriptss.js');

if ($html === false || $css === false || $js === false) {
    exit(1);
}

if (strpos($html, 'id="btn-ajouter"') === false) exit(1);

if (strpos($js, 'ajouterTache') === false) exit(1);

echo "OK : structure et scripts verifies.
";

exit(0);