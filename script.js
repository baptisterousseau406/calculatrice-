const calcul = new Calculatrice();
const affichage = document.querySelector('#affichage');

function mettreAJourAffichage() {
  affichage.textContent = calcul.courant.replace('.', ',');
}

function executer(donnees) {
  if (donnees.chiffre !== undefined) calcul.chiffre(donnees.chiffre);
  else if (donnees.operateur) calcul.choisirOperateur(donnees.operateur);
  else if (donnees.action === 'decimale') calcul.decimale();
  else if (donnees.action === 'egal') calcul.egal();
  else if (donnees.action === 'effacer') calcul.reinitialiser();
  else if (donnees.action === 'supprimer') calcul.supprimer();
}

document.querySelector('.clavier').addEventListener('click', (event) => {
  const bouton = event.target.closest('button');
  if (!bouton) return;
  executer(bouton.dataset);
  mettreAJourAffichage();
});

document.addEventListener('keydown', (event) => {
  if (event.target instanceof HTMLButtonElement && (event.key === 'Enter' || event.key === ' ')) return;
  let traite = true;
  if (/^\d$/.test(event.key)) calcul.chiffre(event.key);
  else if (event.key === '.' || event.key === ',') calcul.decimale();
  else if (['+', '-', '*', '/'].includes(event.key)) calcul.choisirOperateur(event.key);
  else if (event.key === 'Enter' || event.key === '=') calcul.egal();
  else if (event.key === 'Backspace') calcul.supprimer();
  else if (event.key === 'Escape' || event.key.toLowerCase() === 'c') calcul.reinitialiser();
  else traite = false;
  if (!traite) return;
  event.preventDefault();
  mettreAJourAffichage();
});
