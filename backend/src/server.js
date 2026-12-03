// =====================================================================
//  MiniClub - démarrage du serveur
// =====================================================================
const app = require('./app');

const PORT = process.env.PORT || 3000;
// 0.0.0.0 = écouter sur toutes les interfaces : OBLIGATOIRE dans Docker,
// sinon les autres conteneurs (frontend, smoke test) ne peuvent pas joindre l'API.
const HOST = '0.0.0.0';

app.listen(PORT, HOST, () => {
  console.log(`MiniClub API ${process.env.APP_VERSION || 'dev'} démarrée sur http://${HOST}:${PORT}`);
});
