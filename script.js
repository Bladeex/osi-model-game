const cards = document.querySelectorAll('.card');
const slots = document.querySelectorAll('.slot');
const checkButton = document.querySelector('#check');
const resetButton = document.querySelector('#reset');
const resultDisplay = document.querySelector('#result');
let selectedCard = null;

function returnCard(slot) {
    if (slot.placedCard) {
        slot.placedCard.hidden = false;
        slot.textContent = 'Empty';
        slot.placedCard = null;
    }
}

cards.forEach(card => {
    card.addEventListener('click', () => {
        if (selectedCard !== null) {
            selectedCard.classList.remove('selected');
        }
        selectedCard = card;
        selectedCard.classList.add('selected');
        console.log(selectedCard.textContent);
    });
});

slots.forEach(slot => {
    slot.addEventListener('click', () => {
        if (selectedCard !== null) {
            returnCard(slot);
            slot.textContent = selectedCard.textContent;
            slot.placedCard = selectedCard;
            selectedCard.classList.remove('selected');
            selectedCard.hidden = true;
            selectedCard = null;
        } else if (slot.placedCard) {
            returnCard(slot);
        }
    });
});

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
    resultDisplay.textContent = `You got ${score} out of ${cards.length} correct!`;
});

resetButton.addEventListener('click', () => {
    slots.forEach(slot => {
        returnCard(slot);
        slot.disabled = false;
        slot.classList.remove('correct');
    });
    resultDisplay.textContent = '';
    selectedCard.classList.remove('selected');
    selectedCard = null;
});