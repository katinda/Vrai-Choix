# Vrai Choix 💕

Un générateur de "vrais choix" romantiques et drôles où l'homme propose deux options réelles, la partenaire choisit, et le résultat devient un moment adorable à partager.

## Concept

Transformez vos décisions de couple en moments mémorables ! Proposez deux vraies options (pas de blague), laissez votre partenaire choisir, et célébrez sa décision avec style.

## Fonctionnalités

### 1. Créateur de "Vrai Choix" 📝
- Choisissez un thème : Dîner, Sortie, Cadeau, Week-end, Activité, Film
- Proposez 2 options réelles et réalisables
- Ajoutez une phrase galante personnalisée
- Utilisez des templates pré-faits pour gagner du temps

### 2. Mode "Elle a choisi !" 💖
- Partagez un lien unique avec votre partenaire
- Elle clique et choisit entre les deux options
- Célébration immédiate avec confettis et cœurs
- Résultat magnifiquement présenté

### 3. Galerie des "Moments Galants" 🎭
- Tous vos choix complétés en un seul endroit
- Système de votes avec emojis 😍
- Partagez vos plus beaux moments

### 4. Mode "Souvenir de Couple" 📖
- Historique complet de tous vos choix
- Timeline romantique de vos décisions
- Créez votre album de souvenirs

## Comment utiliser

1. **Ouvrez `index.html` dans votre navigateur**
   - Double-cliquez sur le fichier
   - Ou faites un clic droit → Ouvrir avec → Navigateur

2. **Créez votre premier choix**
   - Cliquez sur "Commencer Maintenant"
   - Sélectionnez un thème
   - Remplissez les deux options
   - Ajoutez votre message romantique
   - Cliquez sur "Créer le Choix"

3. **Partagez avec votre partenaire**
   - Copiez le lien unique généré
   - Envoyez-le par SMS, WhatsApp, etc.
   - Elle ouvre le lien et fait son choix

4. **Célébrez ensemble !**
   - Animation de célébration automatique
   - Résultat magnifique à partager
   - Ajouté automatiquement à vos souvenirs

## Technologies utilisées

- **HTML5** - Structure sémantique
- **Tailwind CSS** - Design moderne et responsive
- **CSS3 personnalisé** - Animations et effets romantiques
- **JavaScript (Vanilla)** - Interactivité et gestion des données
- **LocalStorage** - Sauvegarde des choix et souvenirs

## Personnalisation

### Couleurs
Les couleurs romantiques sont définies dans `index.html` (config Tailwind) :
- Rose poudré : `#F8B4D9`
- Bleu ciel : `#B4D7F8`
- Beige chaleureux : `#F5E6D3`

### Animations
Toutes les animations sont dans `styles.css` :
- `fadeIn` - Apparition en fondu
- `slideIn` - Glissement depuis la gauche
- `heartbeat` - Battement de cœur
- `confetti-fall` - Chute de confettis
- `heart-rise` - Montée des cœurs

### Templates
Ajoutez vos propres templates dans `script.js` → fonction `useTemplate()` :
```javascript
'nouveau_template': {
    theme: 'Thème',
    optionA: 'Première option',
    optionB: 'Deuxième option',
    message: 'Votre message romantique'
}
```

## Fonctionnalités futures

- [ ] Export en image PNG/JPG (nécessite html2canvas)
- [ ] Export en vidéo verticale 9:16 pour TikTok/Instagram
- [ ] Musique de fond romantique
- [ ] Voix off IA pour narration
- [ ] Mode couple partagé (synchronisation)
- [ ] Notifications push quand elle choisit
- [ ] Statistiques des choix préférés
- [ ] Thèmes personnalisables
- [ ] Partage direct sur réseaux sociaux

## Structure des fichiers

```
vrai-choix/
│
├── index.html          # Page principale
├── styles.css          # Styles personnalisés et animations
├── script.js           # Logique JavaScript
└── README.md          # Documentation
```

## Compatibilité

- ✅ Chrome/Edge (dernières versions)
- ✅ Firefox (dernières versions)
- ✅ Safari (dernières versions)
- ✅ Mobile responsive
- ✅ Tablette responsive

## Notes importantes

1. **LocalStorage** : Les données sont stockées localement dans le navigateur. Si vous videz les données du navigateur, les choix seront perdus.

2. **Liens uniques** : Les liens fonctionnent tant que les données sont dans le localStorage. Pour un partage permanent, il faudrait un backend.

3. **Partage** : La fonction de partage natif fonctionne sur mobile. Sur desktop, le lien est copié dans le presse-papier.

4. **Images/Vidéos** : Les fonctions de téléchargement nécessitent des bibliothèques supplémentaires (html2canvas, etc.) pour être complètement fonctionnelles.

## Support

Pour toute question ou suggestion :
- Ouvrez une issue sur GitHub
- Contactez le développeur

## Licence

Ce projet est libre d'utilisation pour un usage personnel. Pour un usage commercial, veuillez contacter l'auteur.

---

Fait avec ❤️ pour tous les couples qui aiment se créer des souvenirs magiques

**#VraiChoix #CoupleGoals #MomentsGalants**
