// Global variables
let currentChoice = null;
let allChoices = [];
let currentTheme = '';

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    loadChoices();
    checkUrlParams();
    // updateGallery(); // Removed - Gallery section not needed
    // updateMemories(); // Removed - Memories section not needed
});

// Navigation
function showSection(sectionName) {
    // Hide all sections
    const sections = ['hero', 'create', 'preview', 'choose', 'result'];
    sections.forEach(section => {
        document.getElementById(section).classList.add('hidden');
    });

    // Show requested section
    document.getElementById(sectionName).classList.remove('hidden');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Theme selection
function selectTheme(theme, event) {
    currentTheme = theme;
    document.getElementById('selectedTheme').value = theme;

    // Update UI
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    if (event && event.target) {
        event.target.classList.add('active');
    }
}

// Template usage
function useTemplate(template) {
    if (!template) return;

    const templates = {
        // DÎNERS & RESTAURANTS
        'resto': {
            theme: 'Dîner',
            optionA: 'Restaurant italien avec vin rouge et chandelles 🍷',
            optionB: 'Dîner maison 3 plats que je cuisine avec amour 🍳',
            message: 'Ce soir, c\'est toi qui décides... et je suis prêt pour les deux !'
        },
        'resto2': {
            theme: 'Dîner',
            optionA: 'Restaurant thaï avec pad thaï et curry 🍜',
            optionB: 'Mafé ou Yassa poulet maison préparé avec amour 🍛',
            message: 'Un repas délicieux t\'attend... mais lequel ?'
        },
        'resto3': {
            theme: 'Dîner',
            optionA: 'Restaurant gastronomique en tenue chic 👗',
            optionB: 'Pique-nique romantique au parc avec panier préparé 🧺',
            message: 'Deux ambiances, un seul but : te faire plaisir !'
        },
        'resto4': {
            theme: 'Dîner',
            optionA: 'Brunch du dimanche dans un café cosy ☕',
            optionB: 'Petit-déjeuner au lit que je te prépare 🥐',
            message: 'Comment veux-tu commencer cette journée ensemble ?'
        },
        'resto5': {
            theme: 'Dîner',
            optionA: 'Restaurant mexicain avec margaritas 🌮',
            optionB: 'Tacos maison avec toutes les garnitures 🌯',
            message: 'Épicé ou pas, l\'important c\'est d\'être ensemble !'
        },
        'resto6': {
            theme: 'Dîner',
            optionA: 'Restaurant africain avec thiéboudienne et attiéké 🍛',
            optionB: 'Ndolé ou DG (poulet directeur général) maison 🍗',
            message: 'Saveurs africaines authentiques... quelle version préfères-tu ?'
        },
        'resto7': {
            theme: 'Dîner',
            optionA: 'Restaurant congolais : Poulet à la moambe avec fufu 🍗',
            optionB: 'Moambe maison que je prépare avec amour 🥘',
            message: 'Goût du pays... resto ou ta cuisine préférée ?'
        },
        'resto8': {
            theme: 'Dîner',
            optionA: 'Pondu (feuilles de manioc) avec makayabu au resto 🌿',
            optionB: 'Pondu maison avec poisson salé et fufu/riz 🍚',
            message: 'Plat traditionnel congolais... quelle version veux-tu ?'
        },
        'resto9': {
            theme: 'Dîner',
            optionA: 'Liboke de viande au restaurant avec kwanga 🫔',
            optionB: 'Liboke maison que je prépare dans les feuilles 🍃',
            message: 'Saveurs fumées du Congo... resto ou home made ?'
        },
        'resto10': {
            theme: 'Dîner',
            optionA: 'Madesu (haricots) et riz au restaurant congolais 🫘',
            optionB: 'Madesu maison avec viande fumée et piment 🌶️',
            message: 'Plat réconfortant... où veux-tu le déguster ?'
        },
        'resto11': {
            theme: 'Dîner',
            optionA: 'Restaurant africain : poulet braisé et aloco 🍗',
            optionB: 'Riz jollof maison avec plantain frit 🍚',
            message: 'Saveurs africaines garanties... quelle version préfères-tu ?'
        },
        'resto12': {
            theme: 'Dîner',
            optionA: 'Restaurant marocain : tajine agneau aux pruneaux 🍖',
            optionB: 'Couscous royal maison que je prépare 🥘',
            message: 'Saveurs du Maroc... resto ou fait maison ?'
        },
        'resto13': {
            theme: 'Dîner',
            optionA: 'Pastilla au poulet et harira au resto 🥧',
            optionB: 'Rfissa maison avec msemmen 🍲',
            message: 'Spécialités marocaines... quelle version veux-tu ?'
        },
        'resto14': {
            theme: 'Dîner',
            optionA: 'Tangia marrakchia au restaurant 🍯',
            optionB: 'Kefta tajine avec œufs maison 🥚',
            message: 'Cuisine marocaine authentique... ton choix ?'
        },
        'snack1': {
            theme: 'Dîner',
            optionA: 'Burgers gourmet au resto 🍔',
            optionB: 'Pizzas à partager devant un film 🍕',
            message: 'Soirée snack décontractée... burger ou pizza ?'
        },
        'snack2': {
            theme: 'Dîner',
            optionA: 'Sandwichs/wraps au resto branché 🌯',
            optionB: 'Tapas et planches à partager 🧆',
            message: 'Envie de grignoter... quel style ?'
        },
        'snack3': {
            theme: 'Dîner',
            optionA: 'Fast-food comfort food 🍟',
            optionB: 'Plateau de snacks variés maison 🥨',
            message: 'Soirée décontractée... on grignote quoi ?'
        },

        // SORTIES & ACTIVITÉS
        'cinema': {
            theme: 'Sortie',
            optionA: 'Cinéma pour voir le dernier film romantique 🎬',
            optionB: 'Balade nocturne sous les étoiles avec chocolat chaud ✨',
            message: 'Une soirée ensemble, peu importe laquelle, sera parfaite !'
        },
        'sortie2': {
            theme: 'Sortie',
            optionA: 'Concert ou spectacle (j\'ai déjà les places) 🎵',
            optionB: 'Soirée karaoké juste nous deux à la maison 🎤',
            message: 'De la musique et toi... que demander de plus ?'
        },
        'sortie3': {
            theme: 'Sortie',
            optionA: 'Musée ou exposition d\'art 🎨',
            optionB: 'Après-midi shopping ensemble (mon portefeuille est prêt) 🛍️',
            message: 'Culture ou shopping ? Tu décides !'
        },
        'sortie4': {
            theme: 'Sortie',
            optionA: 'Escape game en duo 🔐',
            optionB: 'Soirée jeux de société cocooning à la maison 🎲',
            message: 'Prête à relever un défi avec moi ?'
        },
        'sortie5': {
            theme: 'Sortie',
            optionA: 'Parc d\'attractions pour la journée 🎢',
            optionB: 'Zoo ou aquarium en amoureux 🐧',
            message: 'Une journée d\'aventure nous attend... où allons-nous ?'
        },
        'sortie6': {
            theme: 'Sortie',
            optionA: 'Bowling ou billard avec défis rigolos 🎳',
            optionB: 'Patinoire main dans la main ⛸️',
            message: 'Un peu de compétition amicale, ça te dit ?'
        },
        'sortie7': {
            theme: 'Sortie',
            optionA: 'Soirée télévision à la maison 📺',
            optionB: 'Cinéma pour voir un film sur grand écran 🎬',
            message: 'Soirée détente... à la maison ou au cinéma ?'
        },

        // WEEK-ENDS & VOYAGES
        'weekend': {
            theme: 'Week-end',
            optionA: 'Chalet à la montagne avec cheminée et chocolat chaud ⛷️',
            optionB: 'Maison de plage avec couchers de soleil 🏖️',
            message: 'Un week-end rien qu\'à nous deux... où veux-tu aller ?'
        },
        'weekend2': {
            theme: 'Week-end',
            optionA: 'City-trip surprise dans une capitale européenne ✈️',
            optionB: 'Week-end nature dans un gîte romantique 🏡',
            message: 'Ville ou campagne ? L\'aventure commence !'
        },
        'weekend3': {
            theme: 'Week-end',
            optionA: 'Spa & bien-être tout le week-end 💆',
            optionB: 'Week-end sportif : rando, vélo, nature 🚴',
            message: 'Détente ou action ? Les deux seront magiques !'
        },
        'weekend4': {
            theme: 'Week-end',
            optionA: 'Nuit insolite : cabane dans les arbres 🌳',
            optionB: 'Hôtel de luxe avec room service 🏨',
            message: 'Aventure ou confort ? Tu choisis notre nid d\'amour !'
        },
        'weekend5': {
            theme: 'Week-end',
            optionA: 'Week-end à la neige : ski et chocolat chaud 🎿',
            optionB: 'Week-end au bord d\'un lac avec canoë 🛶',
            message: 'Froid ou douceur ? Avec toi, tout est parfait !'
        },

        // CADEAUX & SURPRISES
        'cadeau': {
            theme: 'Cadeau',
            optionA: 'Bijou que j\'ai choisi spécialement pour toi 💎',
            optionB: 'Journée spa avec massage en duo 💅',
            message: 'Tu mérites d\'être gâtée... mais comment ?'
        },
        'cadeau2': {
            theme: 'Cadeau',
            optionA: 'Séance photo de couple professionnelle 📸',
            optionB: 'Album photo personnalisé de nos souvenirs 📖',
            message: 'Pour immortaliser notre amour... à ta manière !'
        },
        'cadeau3': {
            theme: 'Cadeau',
            optionA: 'Cours de cuisine/danse/poterie ensemble 👩‍🍳',
            optionB: 'Coffret cadeau surprise (j\'ai une idée en tête) 🎁',
            message: 'Expérience ou surprise ? Tu décides !'
        },
        'cadeau4': {
            theme: 'Cadeau',
            optionA: 'Parfum ou produit de beauté de ton choix 💄',
            optionB: 'Tenue ou accessoire shopping spree 👗',
            message: 'Pour que tu te sentes encore plus belle qu\'avant !'
        },
        'cadeau5': {
            theme: 'Cadeau',
            optionA: 'Plante ou fleurs toutes les semaines pendant 1 mois 🌹',
            optionB: 'Lettre d\'amour écrite à la main chaque jour pendant 1 semaine 💌',
            message: 'Des attentions régulières pour te rappeler mon amour...'
        },

        // ACTIVITÉS ROMANTIQUES
        'massage': {
            theme: 'Activité',
            optionA: 'Je te fais un massage relaxant aux chandelles 💆‍♀️',
            optionB: 'Bain chaud avec bulles, pétales et musique douce 🛁',
            message: 'Tu mérites de te détendre, chérie... choisis ton moment cocooning !'
        },
        'activite2': {
            theme: 'Activité',
            optionA: 'Soirée Netflix avec tes séries préférées 📺',
            optionB: 'Marathon de nos films romantiques favoris 🎬',
            message: 'Soirée détente... qu\'est-ce qu\'on regarde ?'
        },
        'activite3': {
            theme: 'Activité',
            optionA: 'Cours de danse privé chez nous 💃',
            optionB: 'Karaoké et chansons d\'amour à tue-tête 🎶',
            message: 'On danse ou on chante ? De toute façon, je t\'aime !'
        },
        'activite4': {
            theme: 'Activité',
            optionA: 'Atelier cuisine ensemble : je suis ton assistant 👨‍🍳',
            optionB: 'Atelier pâtisserie : on fait des desserts 🧁',
            message: 'Salé ou sucré ? On va s\'amuser en cuisine !'
        },
        'activite5': {
            theme: 'Activité',
            optionA: 'Soirée stargazing avec télescope et couvertures 🔭',
            optionB: 'Feu de camp avec marshmallows et guitare 🔥',
            message: 'Sous les étoiles, avec toi... magique !'
        },
        'activite6': {
            theme: 'Activité',
            optionA: 'Séance photo Instagram dans des lieux canons 📱',
            optionB: 'Journée cocooning : pyjama, bouffe, rien d\'autre 🥱',
            message: 'Active ou relax ? Les deux sont parfaits avec toi !'
        },
        'activite7': {
            theme: 'Activité',
            optionA: 'Soirée peinture ou dessin en duo 🎨',
            optionB: 'Construction de puzzle géant ensemble 🧩',
            message: 'Créatif ou stratégique ? Amusons-nous !'
        },

        // FILMS & SÉRIES
        'film': {
            theme: 'Film',
            optionA: 'Film d\'horreur (je te protégerai) 😱',
            optionB: 'Comédie romantique avec pop-corn 🍿',
            message: 'Frissons ou fous rires ? Choisis notre soirée !'
        },
        'film2': {
            theme: 'Film',
            optionA: 'Marathon Disney/Pixar toute la soirée 🦁',
            optionB: 'Série Netflix qu\'on commence ensemble 📺',
            message: 'Nostalgie ou découverte ? On se fait une soirée !'
        },
        'film3': {
            theme: 'Film',
            optionA: 'Film d\'action explosif 💥',
            optionB: 'Drame romantique avec mouchoirs 😢',
            message: 'Action ou émotions ? Je suis prêt pour tout !'
        },

        // PETITES ATTENTIONS QUOTIDIENNES
        'quotidien': {
            theme: 'Activité',
            optionA: 'Je fais le ménage complet pendant que tu te détends 🧹',
            optionB: 'Je cuisine ton plat préféré ce soir 🍝',
            message: 'Laisse-moi m\'occuper de toi aujourd\'hui !'
        },
        'quotidien2': {
            theme: 'Activité',
            optionA: 'Petit-déjeuner surprise au lit demain matin ☕',
            optionB: 'Dessert surprise ce soir après le dîner 🍰',
            message: 'Une petite douceur pour toi... maintenant ou demain ?'
        },
        'quotidien3': {
            theme: 'Activité',
            optionA: 'Je te lis une histoire avant de dormir 📚',
            optionB: 'Je te chante une chanson (même si je chante mal) 🎵',
            message: 'Pour t\'endormir avec le sourire...'
        },
        'quotidien4': {
            theme: 'Activité',
            optionA: 'Je te dessine un portrait (version amateur) ✏️',
            optionB: 'Je t\'écris un poème d\'amour 💝',
            message: 'Art ou poésie ? Les deux viennent du cœur !'
        },

        // DATES CRÉATIVES
        'date': {
            theme: 'Sortie',
            optionA: 'Coucher de soleil en hauteur avec vue panoramique 🌅',
            optionB: 'Lever de soleil avec café et viennoiseries 🌄',
            message: 'Début ou fin de journée ? Admirons ensemble !'
        },
        'date2': {
            theme: 'Sortie',
            optionA: 'Marché local et courses ensemble pour la semaine 🥬',
            optionB: 'Librairie et on s\'achète chacun un livre 📚',
            message: 'Simple mais ensemble... c\'est ça le bonheur !'
        },
        'date3': {
            theme: 'Sortie',
            optionA: 'Café en terrasse pour papoter pendant des heures ☕',
            optionB: 'Glacier et balade main dans la main 🍦',
            message: 'Douceur garantie... quelle version préfères-tu ?'
        },
        'date4': {
            theme: 'Sortie',
            optionA: 'Jardin botanique ou parc fleuri 🌺',
            optionB: 'Balade à vélo le long de la rivière 🚲',
            message: 'Nature et toi... ma combinaison préférée !'
        },

        // SURPRISES ORIGINALES
        'surprise': {
            theme: 'Cadeau',
            optionA: 'Lettre cachée dans ton sac avec 10 raisons de t\'aimer 💌',
            optionB: 'Playlist personnalisée de "nos chansons" 🎵',
            message: 'Une surprise qui vient du cœur...'
        },
        'surprise2': {
            theme: 'Cadeau',
            optionA: 'Jar de 365 petits mots doux (un par jour) 📝',
            optionB: 'Vidéo montage de nos meilleurs moments 🎥',
            message: 'Pour te rappeler chaque jour à quel point je t\'aime !'
        },
        'surprise3': {
            theme: 'Activité',
            optionA: 'Chasse au trésor romantique dans la maison 🗺️',
            optionB: 'Soirée mystère : je te bande les yeux et te guide 🎭',
            message: 'Mystère et aventure... avec moi comme guide !'
        }
    };

    const selected = templates[template];
    if (selected) {
        selectThemeByName(selected.theme);
        document.getElementById('optionA').value = selected.optionA;
        document.getElementById('optionB').value = selected.optionB;
        document.getElementById('romanticMessage').value = selected.message;
    }
}

function selectThemeByName(themeName) {
    currentTheme = themeName;
    document.getElementById('selectedTheme').value = themeName;

    document.querySelectorAll('.theme-btn').forEach(btn => {
        if (btn.textContent.includes(themeName)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Create choice
function createChoice() {
    const theme = document.getElementById('selectedTheme').value;
    const optionA = document.getElementById('optionA').value.trim();
    const optionB = document.getElementById('optionB').value.trim();
    const message = document.getElementById('romanticMessage').value.trim();

    // Validation
    if (!theme) {
        showToast('Veuillez sélectionner un thème', 'error');
        return;
    }

    if (!optionA || !optionB) {
        showToast('Veuillez remplir les deux options', 'error');
        return;
    }

    if (!message) {
        showToast('Veuillez ajouter une phrase galante', 'error');
        return;
    }

    // Create choice object
    const choice = {
        id: generateId(),
        theme: theme,
        optionA: optionA,
        optionB: optionB,
        message: message,
        createdAt: new Date().toISOString(),
        selected: null,
        votes: 0
    };

    currentChoice = choice;
    saveChoice(choice);
    displayPreview(choice);
    showSection('preview');
    playSuccessAnimation();
}

// Generate unique ID
function generateId() {
    return 'choice_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Display preview
function displayPreview(choice) {
    const themeEmojis = {
        'Dîner': '🍽️',
        'Sortie': '🎭',
        'Cadeau': '🎁',
        'Week-end': '🏖️',
        'Activité': '⚽',
        'Film': '🎬'
    };

    const emoji = themeEmojis[choice.theme] || '💝';

    const previewHTML = `
        <div class="choice-preview animate-fadeIn">
            <div class="text-6xl mb-4 animate-float">${emoji}</div>
            <h3 class="text-2xl font-bold text-romantic-dark mb-4">
                ${choice.theme}
            </h3>
            <div class="handwriting text-xl text-gray-700 mb-6">
                "${choice.message}"
            </div>
            <div class="space-y-4 mt-8">
                <div class="bg-romantic-pink/20 p-4 rounded-xl text-left">
                    <div class="font-semibold text-romantic-dark mb-2">Option A :</div>
                    <div class="text-gray-700">${choice.optionA}</div>
                </div>
                <div class="bg-romantic-blue/20 p-4 rounded-xl text-left">
                    <div class="font-semibold text-romantic-dark mb-2">Option B :</div>
                    <div class="text-gray-700">${choice.optionB}</div>
                </div>
            </div>
            <div class="mt-6 text-sm text-gray-500">
                En attente de sa décision... 💕
            </div>
        </div>
    `;

    document.getElementById('previewContent').innerHTML = previewHTML;

    // Generate unique link
    const baseUrl = window.location.origin + window.location.pathname;
    const uniqueLink = `${baseUrl}?choice=${choice.id}`;
    document.getElementById('uniqueLink').value = uniqueLink;
}

// Copy link
function copyLink() {
    const linkInput = document.getElementById('uniqueLink');
    linkInput.select();
    linkInput.setSelectionRange(0, 99999); // For mobile

    navigator.clipboard.writeText(linkInput.value).then(() => {
        showToast('Lien copié ! Envoyez-le à votre partenaire 💕');
    }).catch(() => {
        // Fallback
        document.execCommand('copy');
        showToast('Lien copié ! Envoyez-le à votre partenaire 💕');
    });
}

// Go to choice page directly
function goToChoiceNow() {
    if (!currentChoice) return;

    displayChoiceSelection(currentChoice);
    showSection('choose');
    showToast('C\'est parti ! Fais ton choix 💕');
}

// Share choice
function shareChoice() {
    const linkInput = document.getElementById('uniqueLink');
    const shareText = `${currentChoice.message}\n\nFais ton choix : ${linkInput.value}`;

    if (navigator.share) {
        navigator.share({
            title: 'Vrai Choix - ' + currentChoice.theme,
            text: shareText,
            url: linkInput.value
        }).catch(() => {
            // User cancelled or error
            copyLink();
        });
    } else {
        copyLink();
    }
}

// Download as image (simplified - would need html2canvas library for full implementation)
function downloadImage() {
    showToast('Génération de l\'image... 📸', 'info');

    // In a real implementation, we'd use html2canvas or similar
    // For now, just show a message
    setTimeout(() => {
        showToast('Fonctionnalité bientôt disponible ! 🎨', 'info');
    }, 1000);
}

// Check URL parameters
function checkUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const choiceId = urlParams.get('choice');

    if (choiceId) {
        const choice = getChoiceById(choiceId);
        if (choice) {
            if (choice.selected) {
                // Already selected, show result
                displayResult(choice);
                showSection('result');
            } else {
                // Show choice selection
                displayChoiceSelection(choice);
                showSection('choose');
            }
        }
    }
}

// Display choice selection
function displayChoiceSelection(choice) {
    const themeEmojis = {
        'Dîner': '🍽️',
        'Sortie': '🎭',
        'Cadeau': '🎁',
        'Week-end': '🏖️',
        'Activité': '⚽',
        'Film': '🎬'
    };

    const emoji = themeEmojis[choice.theme] || '💝';

    const choiceHTML = `
        <div class="animate-fadeIn">
            <div class="text-6xl mb-4 animate-heartbeat">${emoji}</div>
            <h3 class="text-3xl font-bold text-romantic-dark mb-4">
                ${choice.theme}
            </h3>
            <div class="handwriting text-xl text-gray-700 mb-4">
                "${choice.message}"
            </div>
            <p class="text-lg text-gray-600 mb-2">
                À toi de choisir, ma chérie ! 💕
            </p>
            <p class="text-sm text-gray-500 mb-6">
                (Choisis A ou B... La surprise t'attend ! 🎁)
            </p>
        </div>
    `;

    const buttonsHTML = `
        <button onclick="selectOption('${choice.id}', 'A')" class="choice-card bg-gradient-to-br from-romantic-pink/30 to-romantic-pink/10 p-12 rounded-xl border-2 border-romantic-pink hover:border-romantic-pink/80 relative">
            <div class="text-8xl mb-4 animate-float">A</div>
            <div class="text-lg font-semibold text-romantic-dark">Choix Mystère</div>
            <div class="text-sm text-gray-500 mt-2">Clique pour découvrir ✨</div>
        </button>
        <button onclick="selectOption('${choice.id}', 'B')" class="choice-card bg-gradient-to-br from-romantic-blue/30 to-romantic-blue/10 p-12 rounded-xl border-2 border-romantic-blue hover:border-romantic-blue/80 relative">
            <div class="text-8xl mb-4 animate-float">B</div>
            <div class="text-lg font-semibold text-romantic-dark">Choix Mystère</div>
            <div class="text-sm text-gray-500 mt-2">Clique pour découvrir ✨</div>
        </button>
    `;

    document.getElementById('choiceContent').innerHTML = choiceHTML;
    document.getElementById('choiceButtons').innerHTML = buttonsHTML;
}

// Select option
function selectOption(choiceId, option) {
    const choice = getChoiceById(choiceId);
    if (!choice) return;

    choice.selected = option;
    choice.selectedAt = new Date().toISOString();
    updateChoice(choice);

    // Trigger celebration
    triggerConfetti();
    playHearts();

    // Show result after animation
    setTimeout(() => {
        displayResult(choice);
        showSection('result');
    }, 1500);
}

// Display result
function displayResult(choice) {
    const selectedOption = choice.selected === 'A' ? choice.optionA : choice.optionB;
    const optionLetter = choice.selected;

    const resultHTML = `
        <div class="animate-fadeIn">
            <div class="text-8xl mb-6 animate-bounce">🎉</div>
            <h3 class="text-3xl font-bold text-romantic-dark mb-4">
                Elle a choisi !
            </h3>
            <div class="bg-gradient-to-br from-romantic-pink to-romantic-blue text-white text-2xl font-bold py-6 px-8 rounded-2xl mb-6 shadow-lg">
                Option ${optionLetter}
            </div>
            <div class="text-xl text-gray-700 mb-4">
                ${selectedOption}
            </div>
            <div class="handwriting text-lg text-gray-600 mt-6">
                "${choice.message}"
            </div>
            <div class="mt-8 text-sm text-gray-500">
                Choisi le ${new Date(choice.selectedAt).toLocaleDateString('fr-FR')} à ${new Date(choice.selectedAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
            </div>
        </div>
    `;

    document.getElementById('resultContent').innerHTML = resultHTML;
}

// Download result
function downloadResult() {
    showToast('Génération de l\'image... 📸', 'info');
    setTimeout(() => {
        showToast('Fonctionnalité bientôt disponible ! 🎨', 'info');
    }, 1000);
}

// Share result
function shareResult() {
    const choice = currentChoice || allChoices[allChoices.length - 1];
    const selectedOption = choice.selected === 'A' ? choice.optionA : choice.optionB;

    const shareText = `Elle a choisi ! ${selectedOption} 💕\n\n#VraiChoix #CoupleGoals`;

    if (navigator.share) {
        navigator.share({
            title: 'Vrai Choix - Résultat',
            text: shareText
        }).catch(() => {
            showToast('Copié dans le presse-papier !');
        });
    } else {
        navigator.clipboard.writeText(shareText).then(() => {
            showToast('Copié dans le presse-papier !');
        });
    }
}

// Update gallery
function updateGallery() {
    const gallery = document.getElementById('galleryGrid');
    const emptyGallery = document.getElementById('emptyGallery');

    // Get completed choices
    const completedChoices = allChoices.filter(c => c.selected);

    if (completedChoices.length === 0) {
        gallery.classList.add('hidden');
        emptyGallery.classList.remove('hidden');
        return;
    }

    gallery.classList.remove('hidden');
    emptyGallery.classList.add('hidden');

    const galleryHTML = completedChoices.map(choice => {
        const themeEmojis = {
            'Dîner': '🍽️',
            'Sortie': '🎭',
            'Cadeau': '🎁',
            'Week-end': '🏖️',
            'Activité': '⚽',
            'Film': '🎬'
        };
        const emoji = themeEmojis[choice.theme] || '💝';
        const selectedOption = choice.selected === 'A' ? choice.optionA : choice.optionB;

        return `
            <div class="gallery-card bg-white rounded-xl shadow-lg p-6 animate-fadeIn">
                <div class="text-4xl mb-3">${emoji}</div>
                <h4 class="font-bold text-lg text-romantic-dark mb-2">${choice.theme}</h4>
                <div class="text-sm text-gray-600 mb-3 line-clamp-2">${selectedOption}</div>
                <div class="flex items-center justify-between mt-4">
                    <div class="flex gap-2">
                        <button onclick="voteChoice('${choice.id}')" class="vote-btn text-2xl hover:scale-125 transition">
                            😍
                        </button>
                        <span class="text-sm text-gray-500">${choice.votes || 0}</span>
                    </div>
                    <div class="text-xs text-gray-400">
                        ${new Date(choice.selectedAt).toLocaleDateString('fr-FR')}
                    </div>
                </div>
            </div>
        `;
    }).join('');

    gallery.innerHTML = galleryHTML;
}

// Vote on choice
function voteChoice(choiceId) {
    const choice = getChoiceById(choiceId);
    if (!choice) return;

    choice.votes = (choice.votes || 0) + 1;
    updateChoice(choice);
    // updateGallery(); // Removed - Gallery section not needed

    // Show heart animation
    playHearts(1);
}

// Update memories
function updateMemories() {
    const memoriesContent = document.getElementById('memoriesContent');
    const emptyMemories = document.getElementById('emptyMemories');

    const completedChoices = allChoices.filter(c => c.selected);

    if (completedChoices.length === 0) {
        memoriesContent.classList.add('hidden');
        emptyMemories.classList.remove('hidden');
        return;
    }

    memoriesContent.classList.remove('hidden');
    emptyMemories.classList.add('hidden');

    const memoriesHTML = `
        <div class="memory-timeline">
            ${completedChoices.reverse().map(choice => {
                const selectedOption = choice.selected === 'A' ? choice.optionA : choice.optionB;
                return `
                    <div class="memory-item bg-white p-6 rounded-xl shadow-md animate-slideIn">
                        <div class="flex justify-between items-start mb-3">
                            <h4 class="font-bold text-lg text-romantic-dark">${choice.theme}</h4>
                            <span class="text-sm text-gray-500">
                                ${new Date(choice.selectedAt).toLocaleDateString('fr-FR')}
                            </span>
                        </div>
                        <div class="text-gray-700 mb-2">
                            <span class="font-semibold">Choix :</span> ${selectedOption}
                        </div>
                        <div class="text-sm text-gray-600 italic">
                            "${choice.message}"
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;

    memoriesContent.innerHTML = memoriesHTML;
}

// LocalStorage functions
function saveChoice(choice) {
    allChoices.push(choice);
    localStorage.setItem('vraiChoixChoices', JSON.stringify(allChoices));
}

function loadChoices() {
    const stored = localStorage.getItem('vraiChoixChoices');
    if (stored) {
        allChoices = JSON.parse(stored);
    }
}

function getChoiceById(id) {
    return allChoices.find(c => c.id === id);
}

function updateChoice(choice) {
    const index = allChoices.findIndex(c => c.id === choice.id);
    if (index !== -1) {
        allChoices[index] = choice;
        localStorage.setItem('vraiChoixChoices', JSON.stringify(allChoices));
    }
}

// Animations
function triggerConfetti() {
    const confettiContainer = document.getElementById('confetti');
    const colors = ['#F8B4D9', '#B4D7F8', '#F5E6D3', '#FFD700', '#FF69B4'];

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            confettiContainer.appendChild(confetti);

            setTimeout(() => confetti.remove(), 3000);
        }, i * 30);
    }
}

function playHearts(count = 5) {
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart-float';
            heart.textContent = '❤️';
            heart.style.left = Math.random() * 90 + 5 + '%';
            heart.style.bottom = '0';
            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 3000);
        }, i * 200);
    }
}

function playSuccessAnimation() {
    playHearts(3);
    showToast('Choix créé avec succès ! 💕');
}

// Toast notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;

    if (type === 'error') {
        toast.style.background = 'linear-gradient(135deg, #ff6b6b, #ee5a6f)';
    } else if (type === 'info') {
        toast.style.background = 'linear-gradient(135deg, #B4D7F8, #7BB3E8)';
    }

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add fadeOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        to {
            opacity: 0;
            transform: translateY(20px);
        }
    }
`;
document.head.appendChild(style);

// Background Music Control
const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');
const rewindBtn = document.getElementById('rewindBtn');
const forwardBtn = document.getElementById('forwardBtn');
let isMusicPlaying = false;

// Function to toggle music
function toggleMusic() {
    if (isMusicPlaying) {
        backgroundMusic.pause();
        playIcon.classList.remove('hidden');
        pauseIcon.classList.add('hidden');
        isMusicPlaying = false;
    } else {
        backgroundMusic.play().catch(error => {
            console.log('Autoplay prevented:', error);
            showToast('Cliquez sur le bouton pour démarrer la musique 🎵', 'info');
        });
        playIcon.classList.add('hidden');
        pauseIcon.classList.remove('hidden');
        isMusicPlaying = true;
    }
}

// Function to rewind 10 seconds
function rewindMusic() {
    backgroundMusic.currentTime = Math.max(0, backgroundMusic.currentTime - 10);
}

// Function to forward 10 seconds
function forwardMusic() {
    backgroundMusic.currentTime = Math.min(backgroundMusic.duration, backgroundMusic.currentTime + 10);
}

// Add click event to music control buttons
musicToggle.addEventListener('click', toggleMusic);
rewindBtn.addEventListener('click', rewindMusic);
forwardBtn.addEventListener('click', forwardMusic);

// Try to autoplay music when page loads (may be blocked by browser)
window.addEventListener('load', () => {
    // Try to play with a slight delay
    setTimeout(() => {
        backgroundMusic.play()
            .then(() => {
                playIcon.classList.add('hidden');
                pauseIcon.classList.remove('hidden');
                isMusicPlaying = true;
            })
            .catch(error => {
                console.log('Autoplay blocked:', error);
                // Show a subtle hint that music is available
            });
    }, 500);
});

// Handle music ending (it loops, but just in case)
backgroundMusic.addEventListener('ended', () => {
    playIcon.classList.remove('hidden');
    pauseIcon.classList.add('hidden');
    isMusicPlaying = false;
});
