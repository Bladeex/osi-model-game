// OSI Layer Data
const layers = [
    {number: 7, name: 'Application', definition: 'provides access to networking services to programs running on a device'},
    {number: 6, name: 'Presentation', definition: 'responsible for encoding/decoding, encryption/decryption, and data compression/decompression'},
    {number: 5, name: 'Session', definition: 'starts, maintains and ends conversations between applications on different devices'},
    {number: 4, name: 'Transport', definition: 'carries data between applications on different devices, using ports and protocols (TCP/UDP)'},
    {number: 3, name: 'Network', definition: 'decides how to route data between devices using logical (IP) addresses'},
    {number: 2, name: 'Data Link', definition: 'moves frames between two devices on the same local network, using hardware (MAC) addresses'},
    {number: 1, name: 'Physical', definition: 'transmits raw bits through some physical medium (e.g. copper wire)'}
];

function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function renderCards(container, items) {
    items.forEach(item => {
        const el = document.createElement('button');
        el.className = 'card';
        el.draggable = true;
        el.dataset.layer = item.number;     // sets data-layer
        el.textContent = item.definition;   // use textContent, not innerHTML
        container.appendChild(el);
    });
}

function renderLayers(container, items) {
    items.forEach(layer => {
        const div = document.createElement('div');
        div.className = 'layer';

        const span = document.createElement('span');
        span.textContent = `${layer.number}. ${layer.name}`;

        const button = document.createElement('button');
        button.className = 'slot';
        button.dataset.layer = layer.number;
        button.textContent = 'Empty';

        div.appendChild(span);
        div.appendChild(button);
        container.appendChild(div);
    });
}

// function to return a card to the cards container from a placed slot
function returnCard(slot) {
    if (slot.placedCard) {
        slot.placedCard.hidden = false;
        slot.textContent = 'Empty';
        slot.placedCard = null;
    }
}

// function to place a card into a slot
function placeCard(slot, card) {
    returnCard(slot);
    slot.textContent = card.textContent;
    slot.placedCard = card;
    card.classList.remove('selected');
    card.hidden = true;
    if (card === selectedCard) {
        selectedCard = null;
    }
}

// render the shuffled cards and the layers in the HTML
const cardsContainer = document.querySelector('#cards');
const layersContainer = document.querySelector('#layers');
const shuffledLayers = shuffle(layers);
renderCards(cardsContainer, shuffledLayers);
renderLayers(layersContainer, layers);

// load data from HTML
const cards = document.querySelectorAll('.card');
const slots = document.querySelectorAll('.slot');
const checkButton = document.querySelector('#check');
const resetButton = document.querySelector('#reset');
const resultDisplay = document.querySelector('#result');
let selectedCard = null;
let draggedCard = null;

// add event listener to each card to select it when clicked
cards.forEach(card => {
    card.addEventListener('click', () => {
        if (selectedCard !== null) {
            selectedCard.classList.remove('selected');
        }
        selectedCard = card;
        selectedCard.classList.add('selected');
    });

    card.addEventListener('dragstart', () => {
        draggedCard = card;
    });

    card.addEventListener('dragend', () => {
        draggedCard = null;
    });
});

// add event listener to each slot to place the selected card when clicked
// also allows returning a card to the cards container if the slot already has a card placed
slots.forEach(slot => {
    slot.addEventListener('click', () => {
        if (selectedCard !== null) {
            placeCard(slot, selectedCard);
        } else if (slot.placedCard) {
            returnCard(slot);
        }
    });

    slot.addEventListener('dragover', (e) => {
        e.preventDefault();
    });

    slot.addEventListener('drop', (e) => {
        if (draggedCard !== null && !slot.disabled) {
            e.preventDefault();
            placeCard(slot, draggedCard);
            draggedCard = null;
        }
    });
});

// add event listener to the check button to check the answers and display the score
checkButton.addEventListener('click', () => {
    let score = 0;
    slots.forEach(slot => {
        if (slot.placedCard) {
            if (slot.dataset.layer === slot.placedCard.dataset.layer) {
                score++;
                slot.disabled = true;
                slot.classList.add('correct');
            } else {
                returnCard(slot);
            }
        }
    });
    resultDisplay.textContent = `You got ${score} out of ${layers.length} correct!`;
});

// add event listener to the reset button to reset the game by returning all cards to the cards container, enabling all slots and clearing the result display
resetButton.addEventListener('click', () => {
    slots.forEach(slot => {
        returnCard(slot);
        slot.disabled = false;
        slot.classList.remove('correct');
    });
    resultDisplay.textContent = '';
    if (selectedCard) {
        selectedCard.classList.remove('selected');
    }
    selectedCard = null;
    shuffle(cards).forEach(card => cardsContainer.appendChild(card));
});