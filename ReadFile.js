
const fs = require('fs');

const filename = process.argv[2]; // 3ᵉ argument de la ligne de commande

if (!filename) {
  console.error("Usage: node ReadFile.js <nom_du_fichier>");
  process.exit(1);
}

fs.readFile(filename, 'utf8', (err, data) => {
  if (err) {
    console.error("Erreur lors de la lecture du fichier :", err.message);
    process.exit(1);
  }
  console.log(data);
});

