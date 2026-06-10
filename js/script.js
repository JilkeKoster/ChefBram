// ==========================================
// 1. NAVIGATIE & SCHERM ELEMENTEN
// ==========================================
const screenStart = document.getElementById('screen-start');
const screenDiet = document.getElementById('screen-diet');
const screenDislikes = document.getElementById('screen-dislikes');
const screenStaples = document.getElementById('screen-staples');
const screenCamera = document.getElementById('screen-camera');
const screenScan = document.getElementById('screen-scan');
const screenRecipes = document.getElementById('screen-recipes');
const screenIngredientsList = document.getElementById('screen-ingredients-list');
const screenCookingSteps = document.getElementById('screen-cooking-steps');
const screenRating = document.getElementById('screen-rating');
const screenTip = document.getElementById('screen-tip');
const screenSuccess = document.getElementById('screen-success');
const screenCo2Success = document.getElementById('screen-co2-success');
const screenStats = document.getElementById('screen-stats');
const screenProfile = document.getElementById('screen-profile');
const screenInfo = document.getElementById('screen-info');

const btnStart = document.getElementById('btn-start');
const btnToDislikes = document.getElementById('btn-to-dislikes');
const btnToCamera = document.getElementById('btn-to-camera');
const btnBack = document.getElementById('btn-back');
const btnProfile = document.getElementById('btn-profile'); 
const btnShowStats = document.getElementById('btn-show-stats'); 
const btnInfo = document.getElementById('btn-info'); 
const btnCloseStats = document.getElementById('btn-close-stats'); 
const btnCloseInfo = document.getElementById('btn-close-info'); 
const btnToRecipe = document.getElementById('btn-to-recipe');
const btnToCooking = document.getElementById('btn-to-cooking');
const btnFinish = document.getElementById('btn-finish');
const btnSubmitRating = document.getElementById('btn-submit-rating');
const btnTipNext = document.getElementById('btn-tip-next');
const btnSuccessNext = document.getElementById('btn-success-next');
const btnFinalFinish = document.getElementById('btn-final-finish');

// ==========================================
// 2. CAMERA, SCAN, INPUT & RATING ELEMENTEN
// ==========================================
const btnCapture = document.getElementById('btn-capture');
const cameraInput = document.getElementById('camera-input');
const cameraPreview = document.getElementById('camera-preview');
const scanPreview = document.getElementById('scan-preview');
const scanWrapper = document.querySelector('.scan-wrapper');
const savingsCounter = document.getElementById('savings-counter');
const co2Counter = document.getElementById('co2-counter');

// Onboarding & Smaakvoorkeuren elementen
const dietButtons = document.querySelectorAll('.diet-opt-btn');
const dislikesPresetsContainer = document.getElementById('dislikes-presets');
const inputManualDislike = document.getElementById('input-manual-dislike');
const btnAddDislike = document.getElementById('btn-add-dislike');
const staplesPresetsContainer = document.getElementById('staples-presets');
const inputManualStaple = document.getElementById('input-manual-staple');
const btnAddStaple = document.getElementById('btn-add-staple');

// Handmatige ingrediënten elementen op Scherm 3
const ingredientsListContainer = document.getElementById('ingredients-list');
const inputManualIngredient = document.getElementById('input-manual-ingredient');
const btnAddIngredient = document.getElementById('btn-add-ingredient');

// Rating elementen
const stars = document.querySelectorAll('.star-btn');
const feedbackText = document.getElementById('feedback-text');
let currentRatingValue = 0;
let savedImage = null;

// Navigatie-geheugen voor profiel, info en statistieken knoppen
let previousActiveScreen = null; 
let isEditingFromProfileBtn = false;

// Gebruikersprofiel data-object
let userPreferences = {
    diet: 'none',
    dislikes: [],
    staples: []
};

// Globale statistieken
let selectedRecipeTitle = "Romige spinazie-paprika pasta"; 
let appTotals = {
    totalMoney: 0.00,
    totalCo2: 0.0,
    cookedHistory: [] 
};

// ==========================================
// 3. TOP BAR BUTTONS LOGICA
// ==========================================

// Profiel openen
btnProfile.addEventListener('click', () => {
    const activeScreen = document.querySelector('.screen.active');
    const blocked = ['screen-diet','screen-dislikes','screen-staples','screen-stats','screen-info','screen-profile'];
    if (blocked.includes(activeScreen.id)) return;

    previousActiveScreen = activeScreen;
    renderProfileScreen();

    activeScreen.classList.remove('active');
    screenProfile.classList.add('active');
    btnBack.classList.remove('hidden');
});

// Statistieken dashboard openen
btnShowStats.addEventListener('click', () => {
    const activeScreen = document.querySelector('.screen.active');
    const blocked = ['screen-diet','screen-dislikes','screen-staples','screen-stats','screen-info','screen-profile'];
    if (blocked.includes(activeScreen.id)) return;

    previousActiveScreen = activeScreen;
    updateStatsDashboardDisplay();

    activeScreen.classList.remove('active');
    screenStats.classList.add('active');
    btnBack.classList.remove('hidden');
});

// Uitleg informatiescherm openen
btnInfo.addEventListener('click', () => {
    const activeScreen = document.querySelector('.screen.active');
    const blocked = ['screen-diet','screen-dislikes','screen-staples','screen-stats','screen-info','screen-profile'];
    if (blocked.includes(activeScreen.id)) return;

    previousActiveScreen = activeScreen;

    activeScreen.classList.remove('active');
    screenInfo.classList.add('active');
    btnBack.classList.remove('hidden');
});

// Statistieken sluiten
btnCloseStats.addEventListener('click', () => {
    screenStats.classList.remove('active');
    if (previousActiveScreen) {
        previousActiveScreen.classList.add('active');
        if (previousActiveScreen.id === 'screen-start') btnBack.classList.add('hidden');
    } else {
        screenStart.classList.add('active');
        btnBack.classList.add('hidden');
    }
});

// Informatiescherm sluiten
btnCloseInfo.addEventListener('click', () => {
    screenInfo.classList.remove('active');
    if (previousActiveScreen) {
        previousActiveScreen.classList.add('active');
        if (previousActiveScreen.id === 'screen-start') btnBack.classList.add('hidden');
    } else {
        screenStart.classList.add('active');
        btnBack.classList.add('hidden');
    }
});

// ==========================================
// 4. FLUIDE FLOW LOGICA (Knoppen vooruit)
// ==========================================

// Scherm 1 -> Scherm 1b (onboarding) OF direct naar camera als profiel al is ingesteld
let profielOpgeslagen = false;

btnStart.addEventListener('click', () => {
    isEditingFromProfileBtn = false;
    screenStart.classList.remove('active');
    btnBack.classList.remove('hidden');

    if (profielOpgeslagen) {
        // Profiel al bekend — sla onboarding over en ga direct naar camera
        screenCamera.classList.add('active');
    } else {
        screenDiet.classList.add('active');
    }
});

// Scherm 1b -> Scherm 1c (dislikes)
btnToDislikes.addEventListener('click', () => {
    screenDiet.classList.remove('active');
    screenDislikes.classList.add('active');
});

// Scherm 1c -> Scherm 1d (staples)
const btnToStaples = document.getElementById('btn-to-staples');
btnToStaples.addEventListener('click', () => {
    screenDislikes.classList.remove('active');
    screenStaples.classList.add('active');
});

// Scherm 1d -> Scherm 2
btnToCamera.addEventListener('click', () => {
    profielOpgeslagen = true;
    screenStaples.classList.remove('active');
    screenCamera.classList.add('active');
});

// Scherm 2 -> Scherm 3
btnCapture.addEventListener('click', () => {
    if (btnCapture.innerText === "Volgende") {
        screenCamera.classList.remove('active');
        screenScan.classList.add('active');
        startAIScan();
    } else {
        cameraInput.click();
    }
});

cameraInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        savedImage = URL.createObjectURL(file);
        cameraPreview.src = savedImage;
        btnCapture.innerText = "Volgende";
        btnCapture.style.backgroundColor = "var(--bg-light-mint)"; 
        btnCapture.style.color = "var(--primary-dark-green)";
    }
});

// Scherm 3 -> Scherm 4
btnToRecipe.addEventListener('click', () => {
    screenScan.classList.remove('active');
    screenRecipes.classList.add('active');
});

// Scherm 4 -> Scherm 5
document.querySelectorAll('.btn-select-recipe').forEach((button) => {
    button.addEventListener('click', () => {
        selectedRecipeTitle = button.getAttribute('data-recipe-title') || "Lekkere maaltijd";
        screenRecipes.classList.remove('active');
        screenIngredientsList.classList.add('active');
    });
});

// Scherm 5 -> Scherm 6
btnToCooking.addEventListener('click', () => {
    screenIngredientsList.classList.remove('active');
    // Herstel de standaardtitel voor het geval we net uit een historie-reproductie komen
    document.querySelector('#screen-cooking-steps .app-title').innerHTML = `Aan de slag met Chef Bram!`;
    screenCookingSteps.classList.add('active');
});

// Scherm 6 -> Scherm 7
btnFinish.addEventListener('click', () => {
    screenCookingSteps.classList.remove('active');
    screenRating.classList.add('active');
    btnBack.classList.add('hidden'); 
});

// Duurzaamheidstips van Chef Bram
const duurzaamheidsTips = [
    "Zorg dat je altijd pasta, rijst of couscous in huis hebt. Met een paar restjes groenten heb je dan altijd een volwaardige maaltijd op tafel!",
    "De houdbaarheidsdatum op gedroogde kruiden en specerijen is wettelijk verplicht, maar in werkelijkheid blijven ze jaren goed. Ruik er even aan — als ze nog lekker ruiken, kan je ze gewoon gebruiken!",
    "Bewaar je overgebleven groenten in een vochtige doek in de koelkast. Ze blijven zo veel langer vers en je gooit minder weg.",
    "Een halve citroen of limoen die over is? Pers hem uit en vries het sap in ijsblokjesvormpjes. Altijd handig voor soepen, sauzen of drankjes!",
    "Koop vaker seizoensgroenten — die zijn niet alleen goedkoper, maar ook lekkerder en beter voor het milieu. Chef Bram kiest altijd voor wat de natuur op dat moment aanbiedt.",
    "Gekookte rijst of pasta bewaar je prima 3 dagen in de koelkast. Maak altijd wat extra — dan heb je morgen al een vliegende start!",
    "Brood dat begint op te drogen is niet weg! Snijd het in blokjes en bak het knapperig als croutons voor soep of salade.",
    "Bewaar het kookvocht van groenten of pasta niet weg — het zit vol smaak en voedingsstoffen. Gebruik het als basis voor een soep of saus.",
    "Tomatenpuree altijd maar een klein beetje nodig? Vries de rest per eetlepel in op bakpapier. Zo heb je altijd de juiste hoeveelheid bij de hand.",
    "Groene kruiden zoals peterselie of bieslook die beginnen te slinken, kun je fijnhakken en invriezen in een ijsblokjesvorm met een scheutje water. Klaar voor gebruik!"
];

// Scherm 7 -> Scherm Tip
btnSubmitRating.addEventListener('click', () => {
    appTotals.totalMoney += 2.80;
    appTotals.totalCo2 += 0.6;
    appTotals.cookedHistory.push({
        title: selectedRecipeTitle,
        rating: currentRatingValue || 5 
    });

    // Kies een willekeurige tip
    const randomTip = duurzaamheidsTips[Math.floor(Math.random() * duurzaamheidsTips.length)];
    document.getElementById('tip-text').innerText = randomTip;

    screenRating.classList.remove('active');
    screenTip.classList.add('active');
    btnBack.classList.add('hidden');
});

// Scherm Tip -> Scherm 8
btnTipNext.addEventListener('click', () => {
    screenTip.classList.remove('active');
    screenSuccess.classList.add('active');
    animateCounter(savingsCounter, 2.80, "€ ", true);
});

// Scherm 8 -> Scherm 9
btnSuccessNext.addEventListener('click', () => {
    screenSuccess.classList.remove('active');
    screenCo2Success.classList.add('active');
    animateCounter(co2Counter, 0.6, "", false, " kg");
});

// Scherm 9 -> Terug naar Scherm 1
btnFinalFinish.addEventListener('click', () => {
    screenCo2Success.classList.remove('active');
    screenStart.classList.add('active');
    btnBack.classList.add('hidden');
    
    // Camera resetten
    btnCapture.innerText = "Maak foto";
    btnCapture.style.backgroundColor = "";
    btnCapture.style.color = "";
    cameraPreview.src = "img/keuken-placeholder.png";
    cameraInput.value = "";  // ← Fix: zodat dezelfde foto opnieuw gekozen kan worden
    savedImage = null;

    // Scan resetten
    scanWrapper.classList.remove('scanned');
    scanPreview.src = "img/keuken-placeholder.png";

    // Ingrediënten chips resetten naar beginstand
    ingredientsListContainer.innerHTML = `
        <span class="chip scan-chip" data-name="Wortel">Wortel <i class="fa-solid fa-xmark chip-remove"></i></span>
        <span class="chip scan-chip" data-name="Spinazie">Spinazie <i class="fa-solid fa-xmark chip-remove"></i></span>
        <span class="chip scan-chip" data-name="Paprika">Paprika <i class="fa-solid fa-xmark chip-remove"></i></span>
    `;
    attachScanChipRemovalListeners();

    // Invoervelden leegmaken
    inputManualIngredient.value = "";
    inputManualDislike.value = "";

    // Rating resetten
    currentRatingValue = 0;
    feedbackText.value = "";
    stars.forEach(s => {
        s.classList.remove('active', 'fa-solid');
        s.classList.add('fa-regular');
    });
});

// ==========================================
// 5. FUNCTIE: UPDATE DASHBOARD DATA & KLIKBARE HISTORIE
// ==========================================
function updateStatsDashboardDisplay() {
    document.getElementById('total-money-saved').innerText = "€ " + appTotals.totalMoney.toFixed(2).replace('.', ',');
    document.getElementById('total-co2-saved').innerText = appTotals.totalCo2.toFixed(1).replace('.', ',') + " kg";

    // CO₂ vergelijking: 0,6 kg CO₂ ≈ 4 km rijden → factor is 4/0,6 ≈ 6,67 km per kg
    const kmEquivalent = Math.round(appTotals.totalCo2 * 6.67);
    document.getElementById('stat-co2-km').innerText = "≈ " + kmEquivalent + " km autorijden";

    const beerKratten = appTotals.totalMoney / 14.00;
    const festivalTickets = appTotals.totalMoney / 80.00;

    document.getElementById('conversion-beer').innerText = beerKratten.toFixed(1).replace('.', ',') + " kratten";
    document.getElementById('conversion-tickets').innerText = festivalTickets.toFixed(2).replace('.', ',') + " tickets";

    const historyContainer = document.getElementById('history-recipes-list');
    historyContainer.innerHTML = ""; 

    if (appTotals.cookedHistory.length === 0) {
        historyContainer.innerHTML = `<p class="empty-history-text">Je hebt nog geen gerechten gekookt met Chef Bram. Aan de slag!</p>`;
    } else {
        appTotals.cookedHistory.forEach(item => {
            const historyItem = document.createElement('div');
            historyItem.classList.add('history-item-card');

            let starsHtml = "";
            for (let i = 1; i <= 5; i++) {
                if (i <= item.rating) {
                    starsHtml += `<i class="fa-solid fa-star"></i>`;
                } else {
                    starsHtml += `<i class="fa-regular fa-star"></i>`;
                }
            }

            historyItem.innerHTML = `
                <span class="history-recipe-name">${item.title}</span>
                <div class="history-stars">${starsHtml}</div>
            `;

            // GLOEDNIEUW: Maak de kaartjes klikbaar om het recept direct opnieuw te kunnen koken!
            historyItem.addEventListener('click', () => {
                // Sla de titel op voor de eventuele nieuwe beoordeling aan het einde
                selectedRecipeTitle = item.title;

                // Sluit het dashboard en spring direct naar de Bereidingswijze (Scherm 6)
                screenStats.classList.remove('active');
                screenCookingSteps.classList.add('active');

                // Update dynamisch de titel bovenin Scherm 6 om te laten zien welk historisch recept openstaat
                document.querySelector('#screen-cooking-steps .app-title').innerHTML = item.title;

                // Toon de terugknop om eventueel weer terug te keren naar de statistieken
                btnBack.classList.remove('hidden');
                previousActiveScreen = screenStats;
            });

            historyContainer.appendChild(historyItem);
        });
    }
}

// ==========================================
// 6. INTERACTIE LOGICA: DIËTEN & DISLIKES (Scherm 1b & 1c)
// ==========================================
dietButtons.forEach(button => {
    button.addEventListener('click', () => {
        dietButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        userPreferences.diet = button.getAttribute('data-diet');
    });
});

document.querySelectorAll('.dislike-chip').forEach(chip => {
    chip.addEventListener('click', (e) => {
        if (e.target.classList.contains('chip-remove')) return;

        chip.classList.toggle('selected');
        const value = chip.getAttribute('data-value');
        if (chip.classList.contains('selected')) {
            userPreferences.dislikes.push(value);
        } else {
            userPreferences.dislikes = userPreferences.dislikes.filter(item => item !== value);
        }
    });

    const removeIcon = chip.querySelector('.chip-remove');
    if (removeIcon) {
        removeIcon.addEventListener('click', () => {
            const value = chip.getAttribute('data-value');
            userPreferences.dislikes = userPreferences.dislikes.filter(item => item !== value);
            chip.remove(); 
        });
    }
});

function addManualDislike() {
    const textValue = inputManualDislike.value.trim().toLowerCase();
    if (textValue !== "") {
        if (!userPreferences.dislikes.includes(textValue)) {
            userPreferences.dislikes.push(textValue);
        }
        
        const newChip = document.createElement('span');
        newChip.classList.add('chip', 'dislike-chip', 'selected');
        newChip.setAttribute('data-value', textValue);
        newChip.innerHTML = `${inputManualDislike.value.trim()} <i class="fa-solid fa-xmark chip-remove"></i>`;
        
        newChip.addEventListener('click', () => {
            newChip.remove();
            userPreferences.dislikes = userPreferences.dislikes.filter(item => item !== textValue);
        });

        dislikesPresetsContainer.appendChild(newChip);
        inputManualDislike.value = "";
        inputManualDislike.focus();
    }
}

btnAddDislike.addEventListener('click', addManualDislike);
inputManualDislike.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addManualDislike();
});

// ==========================================
// 6b. INTERACTIE LOGICA: BASISPRODUCTEN (Scherm staples)
// ==========================================
document.querySelectorAll('.staple-chip').forEach(chip => {
    chip.addEventListener('click', () => {
        chip.classList.toggle('selected');
        const value = chip.getAttribute('data-value');
        if (chip.classList.contains('selected')) {
            if (!userPreferences.staples.includes(value)) userPreferences.staples.push(value);
        } else {
            userPreferences.staples = userPreferences.staples.filter(i => i !== value);
        }
    });
});

function addManualStaple(inputEl, containerEl) {
    const textValue = inputEl.value.trim();
    if (textValue === '') return;
    const lower = textValue.toLowerCase();
    if (!userPreferences.staples.includes(lower)) userPreferences.staples.push(lower);

    const newChip = document.createElement('span');
    newChip.classList.add('chip', 'staple-chip', 'selected');
    newChip.setAttribute('data-value', lower);
    newChip.innerHTML = `${textValue} <i class="fa-solid fa-check chip-check"></i>`;
    newChip.addEventListener('click', () => {
        newChip.remove();
        userPreferences.staples = userPreferences.staples.filter(i => i !== lower);
    });

    containerEl.appendChild(newChip);
    inputEl.value = '';
    inputEl.focus();
}

btnAddStaple.addEventListener('click', () => addManualStaple(inputManualStaple, staplesPresetsContainer));
inputManualStaple.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addManualStaple(inputManualStaple, staplesPresetsContainer);
});

// ==========================================
// 6c. PROFIELSCHERM: RENDEREN & OPSLAAN
// ==========================================
function renderProfileScreen() {
    // Dieet: sync actieve knop in profielscherm
    document.querySelectorAll('#profile-diet-options .diet-opt-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-diet') === userPreferences.diet);
        btn.addEventListener('click', () => {
            document.querySelectorAll('#profile-diet-options .diet-opt-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            userPreferences.diet = btn.getAttribute('data-diet');
        });
    });

    // Dislikes
    const dislikesList = document.getElementById('profile-dislikes-list');
    dislikesList.innerHTML = '';
    userPreferences.dislikes.forEach(value => {
        const chip = document.createElement('span');
        chip.classList.add('chip', 'dislike-chip', 'selected');
        chip.setAttribute('data-value', value);
        chip.innerHTML = `${value} <i class="fa-solid fa-xmark chip-remove"></i>`;
        chip.querySelector('.chip-remove').addEventListener('click', () => {
            chip.remove();
            userPreferences.dislikes = userPreferences.dislikes.filter(i => i !== value);
        });
        dislikesList.appendChild(chip);
    });

    // Staples
    const staplesList = document.getElementById('profile-staples-list');
    staplesList.innerHTML = '';
    userPreferences.staples.forEach(value => {
        const chip = document.createElement('span');
        chip.classList.add('chip', 'staple-chip', 'selected');
        chip.setAttribute('data-value', value);
        chip.innerHTML = `${value} <i class="fa-solid fa-check chip-check"></i>`;
        chip.querySelector('.chip-check').addEventListener('click', () => {
            chip.remove();
            userPreferences.staples = userPreferences.staples.filter(i => i !== value);
        });
        chip.addEventListener('click', () => {
            chip.remove();
            userPreferences.staples = userPreferences.staples.filter(i => i !== value);
        });
        staplesList.appendChild(chip);
    });
}

// Profiel-dislike toevoegen
const inputProfileDislike = document.getElementById('input-profile-dislike');
const btnProfileAddDislike = document.getElementById('btn-profile-add-dislike');
function addProfileDislike() {
    const textValue = inputProfileDislike.value.trim().toLowerCase();
    if (!textValue) return;
    if (!userPreferences.dislikes.includes(textValue)) userPreferences.dislikes.push(textValue);
    const dislikesList = document.getElementById('profile-dislikes-list');
    const chip = document.createElement('span');
    chip.classList.add('chip', 'dislike-chip', 'selected');
    chip.setAttribute('data-value', textValue);
    chip.innerHTML = `${textValue} <i class="fa-solid fa-xmark chip-remove"></i>`;
    chip.querySelector('.chip-remove').addEventListener('click', () => {
        chip.remove();
        userPreferences.dislikes = userPreferences.dislikes.filter(i => i !== textValue);
    });
    dislikesList.appendChild(chip);
    inputProfileDislike.value = '';
    inputProfileDislike.focus();
}
btnProfileAddDislike.addEventListener('click', addProfileDislike);
inputProfileDislike.addEventListener('keypress', (e) => { if (e.key === 'Enter') addProfileDislike(); });

// Profiel-staple toevoegen
const inputProfileStaple = document.getElementById('input-profile-staple');
const btnProfileAddStaple = document.getElementById('btn-profile-add-staple');
function addProfileStaple() {
    const textValue = inputProfileStaple.value.trim();
    if (!textValue) return;
    const lower = textValue.toLowerCase();
    if (!userPreferences.staples.includes(lower)) userPreferences.staples.push(lower);
    const staplesList = document.getElementById('profile-staples-list');
    const chip = document.createElement('span');
    chip.classList.add('chip', 'staple-chip', 'selected');
    chip.setAttribute('data-value', lower);
    chip.innerHTML = `${textValue} <i class="fa-solid fa-check chip-check"></i>`;
    chip.addEventListener('click', () => {
        chip.remove();
        userPreferences.staples = userPreferences.staples.filter(i => i !== lower);
    });
    staplesList.appendChild(chip);
    inputProfileStaple.value = '';
    inputProfileStaple.focus();
}
btnProfileAddStaple.addEventListener('click', addProfileStaple);
inputProfileStaple.addEventListener('keypress', (e) => { if (e.key === 'Enter') addProfileStaple(); });

// Profiel opslaan knop
document.getElementById('btn-save-profile').addEventListener('click', () => {
    profielOpgeslagen = true;
    screenProfile.classList.remove('active');
    if (previousActiveScreen) {
        previousActiveScreen.classList.add('active');
        if (previousActiveScreen.id === 'screen-start') btnBack.classList.add('hidden');
    } else {
        screenStart.classList.add('active');
        btnBack.classList.add('hidden');
    }
});

// ==========================================
// 7. LOGICA INGREDIËNTEN CHIPS TOEVOEGEN & VERWIJDEREN (Scherm 3)
// ==========================================

// Modal elementen
const quantityModal = document.getElementById('quantity-modal');
const modalIngredientName = document.getElementById('modal-ingredient-name');
const modalQuantityInput = document.getElementById('modal-quantity-input');
const modalBtnSave = document.getElementById('modal-btn-save');
const modalBtnCancel = document.getElementById('modal-btn-cancel');
const modalQuickBtns = document.querySelectorAll('.modal-quick-btn');
let activeChip = null;

function openQuantityModal(chip) {
    activeChip = chip;
    const name = chip.getAttribute('data-name') || chip.childNodes[0].textContent.trim().replace('?', '');
    modalIngredientName.innerText = name;

    // Vul huidig quantity in als die al bestaat
    const existingQty = chip.getAttribute('data-quantity') || '';
    modalQuantityInput.value = existingQty;

    // Reset snelknoppen
    modalQuickBtns.forEach(b => b.classList.remove('active'));
    if (existingQty) {
        modalQuickBtns.forEach(b => {
            if (b.getAttribute('data-value') === existingQty) b.classList.add('active');
        });
    }

    quantityModal.classList.remove('hidden');
    setTimeout(() => modalQuantityInput.focus(), 300);
}

function closeQuantityModal() {
    quantityModal.classList.add('hidden');
    activeChip = null;
    modalQuantityInput.value = '';
    modalQuickBtns.forEach(b => b.classList.remove('active'));
}

function saveQuantity() {
    if (!activeChip) return;
    const quantity = modalQuantityInput.value.trim();
    const name = activeChip.getAttribute('data-name');

    activeChip.setAttribute('data-quantity', quantity);

    // Update de chip-tekst: naam + hoeveelheid badge + verwijder-icoon
    const quantityBadge = quantity
        ? `<span class="chip-quantity">${quantity}</span> `
        : '';
    activeChip.innerHTML = `${name} ${quantityBadge}<i class="fa-solid fa-xmark chip-remove"></i>`;

    // Herbevestig de verwijder-listener
    activeChip.querySelector('.chip-remove').addEventListener('click', (e) => {
        e.stopPropagation();
        activeChip.remove();
    });

    closeQuantityModal();
}

// Snelknoppen in modal
modalQuickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        modalQuickBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        modalQuantityInput.value = btn.getAttribute('data-value');
    });
});

modalBtnSave.addEventListener('click', saveQuantity);
modalBtnCancel.addEventListener('click', closeQuantityModal);
modalQuantityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') saveQuantity();
});

// Klik buiten modal sluit hem
quantityModal.addEventListener('click', (e) => {
    if (e.target === quantityModal) closeQuantityModal();
});
function attachScanChipRemovalListeners() {
    document.querySelectorAll('.scan-chip').forEach(chip => {
        // Verwijder bestaande listeners door een clone te maken (alleen als nog niet gedaan)
        if (chip.dataset.listenerAttached) return;
        chip.dataset.listenerAttached = 'true';

        // Klik op het x-icoontje: verwijder chip
        const removeIcon = chip.querySelector('.chip-remove');
        if (removeIcon) {
            removeIcon.addEventListener('click', (e) => {
                e.stopPropagation();
                chip.remove();
            });
        }

        // Klik op de chip zelf: open hoeveelheid modal
        chip.addEventListener('click', (e) => {
            if (e.target.classList.contains('chip-remove')) return;
            openQuantityModal(chip);
        });
    });
}
attachScanChipRemovalListeners();

function addSingleIngredientChip() {
    const textValue = inputManualIngredient.value.trim();
    if (textValue !== "") {
        const newChip = document.createElement('span');
        newChip.classList.add('chip', 'scan-chip'); 
        newChip.setAttribute('data-name', textValue);
        newChip.innerHTML = `${textValue} <i class="fa-solid fa-xmark chip-remove"></i>`;
        ingredientsListContainer.appendChild(newChip);
        attachScanChipRemovalListeners();
        inputManualIngredient.value = "";
        inputManualIngredient.focus();
    }
}

btnAddIngredient.addEventListener('click', addSingleIngredientChip);
inputManualIngredient.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') addSingleIngredientChip();
});

// ==========================================
// 8. LOGICA INTERACTIEVE STERREN
// ==========================================
stars.forEach((star) => {
    star.addEventListener('click', () => {
        const rating = parseInt(star.getAttribute('data-value'));
        currentRatingValue = rating;
        stars.forEach((s) => {
            const sValue = parseInt(s.getAttribute('data-value'));
            if (sValue <= rating) {
                s.classList.add('active', 'fa-solid');
                s.classList.remove('fa-regular');
            } else {
                s.classList.remove('active', 'fa-solid');
                s.classList.add('fa-regular');
            }
        });
    });
});

// ==========================================
// 9. FUNCTIES: AI SCAN & UNIVERSELE TELLER
// ==========================================
function startAIScan() {
    if (savedImage) {
        scanPreview.src = savedImage;
    }
    scanWrapper.classList.remove('scanned');
    setTimeout(() => {
        scanWrapper.classList.add('scanned');
    }, 3000); 
}

function animateCounter(element, target, prefix = "", isMoney = true, suffix = "") {
    let current = 0;
    const duration = 1500;
    const start = performance.now();
    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        current = progress * target;
        if (isMoney) {
            element.innerText = prefix + current.toFixed(2).replace('.', ',');
        } else {
            element.innerText = prefix + current.toFixed(1).replace('.', ',') + suffix;
        }
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// ==========================================
// 10. TERUGKNOP LOGICA (Achteruit reizen)
// ==========================================
btnBack.addEventListener('click', () => {
    const activeScreen = document.querySelector('.screen.active');

    if (['screen-stats','screen-info','screen-profile'].includes(activeScreen.id)) {
        activeScreen.classList.remove('active');
        if (previousActiveScreen) {
            previousActiveScreen.classList.add('active');
            if (previousActiveScreen.id === 'screen-start') btnBack.classList.add('hidden');
        } else {
            screenStart.classList.add('active');
            btnBack.classList.add('hidden');
        }
        return;
    }

    if (screenDiet.classList.contains('active')) {
        screenDiet.classList.remove('active');
        screenStart.classList.add('active');
        btnBack.classList.add('hidden');
    }
    else if (screenDislikes.classList.contains('active')) {
        screenDislikes.classList.remove('active');
        screenDiet.classList.add('active');
    }
    else if (screenStaples.classList.contains('active')) {
        screenStaples.classList.remove('active');
        screenDislikes.classList.add('active');
    }
    else if (screenCamera.classList.contains('active')) {
        screenCamera.classList.remove('active');
        screenStaples.classList.add('active');
    } 
    else if (screenScan.classList.contains('active')) {
        screenScan.classList.remove('active');
        screenCamera.classList.add('active');
    } 
    else if (screenRecipes.classList.contains('active')) {
        screenRecipes.classList.remove('active');
        screenScan.classList.add('active');
        startAIScan();
    } 
    else if (screenIngredientsList.classList.contains('active')) {
        screenIngredientsList.classList.remove('active');
        screenRecipes.classList.add('active');
    }
    else if (screenCookingSteps.classList.contains('active')) {
        screenCookingSteps.classList.remove('active');
        if (previousActiveScreen && previousActiveScreen.id === 'screen-stats') {
            screenStats.classList.add('active');
        } else {
            screenIngredientsList.classList.add('active');
        }
    }
});

// ==========================================
// 11. MOBIELE VERBETERINGEN
// ==========================================

// Scroll scherm terug naar boven bij schermwissel
function scrollScreenToTop() {
    const activeScreen = document.querySelector('.screen.active');
    if (activeScreen) activeScreen.scrollTop = 0;
}
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
    btn.addEventListener('click', () => setTimeout(scrollScreenToTop, 50));
});

// iOS: voorkom dat de pagina mee-scrollt buiten de app
document.addEventListener('touchmove', (e) => {
    if (e.target.closest('.screen') || e.target.closest('.modal-card')) return;
    e.preventDefault();
}, { passive: false });

// Sluit toetsenbord bij tap buiten een inputveld
document.addEventListener('touchend', (e) => {
    const tag = e.target.tagName.toLowerCase();
    if (tag !== 'input' && tag !== 'textarea') {
        document.activeElement?.blur();
    }
});