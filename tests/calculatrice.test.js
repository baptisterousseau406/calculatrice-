const test = require('node:test');
const assert = require('node:assert/strict');
const Calculatrice = require('../calculatrice.js');

function enterurer(calcul, valeur) {
  for (const caractere of valeur) {
    if (caractere === '.') calcul.decimale();
    else calcul.chiffre(caractere);
  }
}

test('Additionne deux nombres', () => {
  const calcul = new Calculatrice();
  enterurer(calcul, '2');
  calcul.choisirOperateur('+');
  enterurer(calcul, '3');
  calcul.egal();
  assert.equal(calcul.courant, '5');
});

test('Enchaîne les opérations', () => {
  const calcul = new Calculatrice();
  enterurer(calcul, '2');
  calcul.choisirOperateur('+');
  enterurer(calcul, '3');
  calcul.choisirOperateur('*');
  enterurer(calcul, '4');
  calcul.egal();
  assert.equal(calcul.courant, '20');
});

test('Calcule avec des décimales', () => {
  const calcul = new Calculatrice();
  enterurer(calcul, '1.5');
  calcul.choisirOperateur('+');
  enterurer(calcul, '2.25');
  calcul.egal();
  assert.equal(calcul.courant, '3.75');
});

test('Signale une division par zéro et permet de recommencer', () => {
  const calcul = new Calculatrice();
  enterurer(calcul, '8');
  calcul.choisirOperateur('/');
  enterurer(calcul, '0');
  calcul.egal();
  assert.equal(calcul.courant, 'Erreur');
  assert.equal(calcul.erreur, true);
  calcul.chiffre('4');
  assert.equal(calcul.courant, '4');
  assert.equal(calcul.erreur, false);
});

test('Supprime un chiffre et efface le calcul', () => {
  const calcul = new Calculatrice();
  enterurer(calcul, '123');
  calcul.supprimer();
  assert.equal(calcul.courant, '12');
  calcul.reinitialiser();
  assert.equal(calcul.courant, '0');
});
