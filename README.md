# ⚡ Chapitre 4 — Bases de l’électricité en régime alternatif

Cours interactif de révision pour le **BTS CIEL 1 (option A)**, thème 2 « Signaux et filtres ».
Tout le chapitre, des simulations à manipuler et de l’entraînement auto-corrigé, dans une seule page au design inspiré de *Liquid Glass* d’Apple.

### 👉 [Ouvrir le site](https://matpro22.github.io/bts-ciel-regime-alternatif/)

---

## Sommaire du cours

| Partie | Chapitres |
|---|---|
| **A · Rappels de maths** | I. Cosinus et sinus · II. Les vecteurs · III. Les nombres complexes · IV. La dérivée |
| **B · Régime sinusoïdal** | V. La tension sinusoïdale · VI. Période, fréquence et pulsation · VII. Lecture à l’oscilloscope · VIII. Valeur moyenne et valeur efficace · IX. Notation complexe d’un signal · X. Loi d’Ohm et impédances · XI. Puissance en régime sinusoïdal |
| **C · Temporel et fréquentiel** | XII. Représentation temporelle · XIII. Représentation fréquentielle · XIV. Bruit et rapport signal sur bruit |
| **Révision** | L’essentiel du chapitre sur une page |

Chaque chapitre reprend les définitions, propriétés, méthodes et figures du cours. Il ajoute :
- des encadrés **Astuce**, **Attention** (les pièges classiques) et **À quoi ça sert ?** ;
- des moyens mnémotechniques.

## 17 simulations interactives

| Thème | Simulations |
|---|---|
| Oscilloscope | **Oscilloscope virtuel + GBF** : 5 formes de signal, 2 voies, couplage DC/AC, mesures automatiques, FFT en V ou dBV, piège de la sortie 50 Ω, 3 défis tirés au hasard |
| Maths | Degrés ↔ radians · Cercle trigonométrique → sinusoïde · Battements (à écouter) · Plan complexe · Tangente et dérivée |
| Régime sinusoïdal | Sinusoïde paramétrable · Convertisseur f / T / ω · Aires, valeur moyenne et efficace · Somme de vecteurs de Fresnel |
| Impédances | Impédance de R, L, C en fonction de f · Circuit RC série résolu pas à pas · Régimes transitoires RC et RLC |
| Spectres et décibels | Synthèse de Fourier (à écouter, avec des timbres d’instruments) · Convertisseur dBm et bilan de liaison radio · Convertisseur dBV / dBµV · Rapport signal sur bruit sur un analyseur de spectre |

## Entraînement

- **3 quiz** (43 questions, une série par partie). Chaque réponse est expliquée et renvoie au chapitre concerné. Le score final liste les chapitres à revoir.
- **9 types d’exercices pas à pas**, avec des valeurs différentes à chaque tirage. Les réponses sont acceptées à 2 % près et la correction se dévoile une étape à la fois.
- **38 flashcards de formules**, filtrables par partie. Les cartes « À revoir » reviennent plus loin dans le paquet.

## Utilisation

- **En ligne** : [matpro22.github.io/bts-ciel-regime-alternatif](https://matpro22.github.io/bts-ciel-regime-alternatif/)
- **Hors-ligne** : télécharger [`index.html`](index.html) et l’ouvrir dans un navigateur. Le fichier est autonome : aucune connexion, aucune police ni bibliothèque externe.

| Raccourci | Action |
|---|---|
| `Ctrl` + `K` (ou `⌘` + `K`) | Rechercher une notion, une formule ou une simulation |
| `Échap` | Fermer la recherche ou le sommaire |
| `Espace` / `Entrée` | Retourner une flashcard |
| `←` / `→` | Flashcard précédente / suivante |
| `Entrée` | Vérifier un exercice |

Le bouton en forme de demi-cercle bascule entre le thème clair et le thème sombre. Le choix est mémorisé.

## Design

Le site applique au web les principes de Liquid Glass :
- **Le verre est réservé à la navigation** qui flotte au-dessus du contenu : la barre du haut, le sommaire, la recherche et les boutons en bas à droite. Ils sont floutés, avec un reflet qui suit le pointeur.
- **Le contenu reste sur des surfaces pleines**, pour rester lisible. Il n’y a jamais de verre sur du verre.
- **La couleur vient du fond** et des repères de parties : A violet, B bleu, C vert.
- **Les préférences d’accessibilité sont respectées** : réduction des animations, réduction de la transparence, contraste renforcé.

Les formules sont écrites en LaTeX et converties en MathML par un petit convertisseur intégré : elles s’affichent nativement, sans bibliothèque externe. Les figures et les simulations sont dessinées en `<canvas>`.

## Structure du projet

```
├── index.html          ← le site complet, généré (ne pas modifier à la main)
├── build.mjs           ← assemble src/ en un seul fichier
└── src/
    ├── index.html      ← squelette de la page
    ├── style.css       ← styles (thèmes, Liquid Glass, mise en page)
    ├── html/           ← contenu du cours, une partie par fichier
    └── js/
        ├── math.js     ← convertisseur LaTeX → MathML
        ├── core.js     ← outils : dessin, contrôles, navigation, recherche
        ├── figs.js     ← figures du cours
        ├── sims-a.js   ← simulations de la partie A
        ├── sims-b.js   ← oscilloscope, impédances, dBm…
        ├── sims-c.js   ← transitoires, Fourier, dBV, RSB
        └── train.js    ← quiz, exercices et flashcards
```

## Modifier le site

Il faut [Node.js](https://nodejs.org) 18 ou plus récent. Après une modification dans `src/`, régénérer la page :

```bash
node build.mjs
```

Pour la tester en local :

```bash
python -m http.server 8765
```

puis ouvrir <http://localhost:8765>. Il suffit ensuite de pousser `index.html` sur la branche `main` pour mettre à jour le site en ligne.

---

> Les simulations utilisent des modèles idéalisés (composants parfaits, pas de bruit de mesure). En TP, c’est la mesure réelle qui fait foi.
>
> Contenu d’après le chapitre 4 du cours de BTS CIEL 1, option A.
