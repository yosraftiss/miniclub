// =====================================================================
//  MiniClub - frontend
//  La page appelle l'API avec fetch('/api/...').
//  nginx transmet ces appels au backend (voir nginx.conf.template).
// =====================================================================

// Afficher la liste des membres
async function chargerMembres() {
  const res = await fetch('/api/members');
  const members = await res.json();

  const liste = document.getElementById('members');
  liste.innerHTML = '';
  members.forEach((m) => {
    const li = document.createElement('li');
    li.textContent = `${m.nom} - ${m.role} `;

    const bouton = document.createElement('button');
    bouton.textContent = 'Supprimer';
    bouton.onclick = () => supprimerMembre(m.id);

    li.appendChild(bouton);
    liste.appendChild(li);
  });
  document.getElementById('count').textContent = members.length;
}

// Ajouter un membre (formulaire)
async function ajouterMembre(event) {
  event.preventDefault();   // ne pas recharger la page
  const nom = document.getElementById('nom').value;
  const role = document.getElementById('role').value;

  const res = await fetch('/api/members', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nom: nom, role: role }),
  });

  const message = document.getElementById('message');
  if (res.status === 201) {
    message.textContent = 'Membre ajouté';
    document.getElementById('nom').value = '';
    chargerMembres();
  } else {
    const erreur = await res.json();
    message.textContent = erreur.error;
  }
}

// Supprimer un membre
async function supprimerMembre(id) {
  await fetch(`/api/members/${id}`, { method: 'DELETE' });
  chargerMembres();
}

// Afficher la version de l'application (en bas de la page)
async function chargerVersion() {
  const res = await fetch('/api/version');
  const data = await res.json();
  document.getElementById('version').textContent = data.version;
}

// Au chargement de la page
document.getElementById('member-form').addEventListener('submit', ajouterMembre);
chargerMembres();
chargerVersion();
