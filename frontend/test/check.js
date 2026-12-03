// =====================================================================
//  Vérification du frontend (lancée pendant "docker build")
//  Si un élément indispensable manque dans index.html, le build échoue.
//  (La syntaxe de app.js est vérifiée à part avec : node --check)
// =====================================================================
const fs = require('fs');
const assert = require('assert');

const html = fs.readFileSync('public/index.html', 'utf8');

const obligatoires = [
  '<title>',                 // titre de la page
  'id="member-form"',        // formulaire d'ajout
  'id="members"',            // liste des membres
  'id="version"',            // version affichée en bas
  'src="app.js"',            // le script est bien chargé
];

for (const element of obligatoires) {
  assert.ok(html.includes(element), `index.html : élément manquant -> ${element}`);
  console.log(`OK  index.html contient ${element}`);
}
console.log('Frontend vérifié : PASSED');
