class Calculatrice {
  constructor() {
    this.reinitialiser();
  }

  reinitialiser() {
    this.courant = '0';
    this.precedent = null;
    this.operateur = null;
    this.nouveauNombre = false;
    this.erreur = false;
  }

  formater(nombre) {
    if (!Number.isFinite(nombre)) return 'Erreur';
    return String(Math.round((nombre + Number.EPSILON) * 1e10) / 1e10);
  }

  calculer(a, b, op) {
    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === '*') return a * b;
    if (op === '/') return b === 0 ? NaN : a / b;
    return b;
  }

  chiffre(v) {
    if (!/^\d$/.test(v)) return;
    if (this.erreur) this.reinitialiser();
    if (this.nouveauNombre) {
      this.courant = v;
      this.nouveauNombre = false;
    } else {
      this.courant = this.courant === '0' ? v : this.courant + v;
    }
  }

  decimale() {
    if (this.erreur) this.reinitialiser();
    if (this.nouveauNombre) {
      this.courant = '0.';
      this.nouveauNombre = false;
    } else if (!this.courant.includes('.')) {
      this.courant += '.';
    }
  }

  choisirOperateur(op) {
    if (this.erreur || !['+', '-', '*', '/'].includes(op)) return;
    const valeur = Number(this.courant);
    if (this.operateur && this.nouveauNombre) {
      this.operateur = op;
      return;
    }
    if (this.precedent === null) {
      this.precedent = valeur;
    } else if (this.operateur) {
      this.precedent = this.calculer(this.precedent, valeur, this.operateur);
      this.courant = this.formater(this.precedent);
      if (this.courant === 'Erreur') this.erreur = true;
    }
    this.operateur = op;
    this.nouveauNombre = true;
  }

  egal() {
    if (this.erreur || this.operateur === null || this.precedent === null) return;
    this.courant = this.formater(this.calculer(this.precedent, Number(this.courant), this.operateur));
    this.precedent = null;
    this.operateur = null;
    this.nouveauNombre = true;
    this.erreur = this.courant === 'Erreur';
  }

  supprimer() {
    if (this.erreur || this.nouveauNombre) return;
    this.courant = this.courant.length > 1 ? this.courant.slice(0, -1) : '0';
    if (this.courant === '-' || this.courant === '') this.courant = '0';
  }
}

if (typeof module !== 'undefined') {
  module.exports = Calculatrice;
}
