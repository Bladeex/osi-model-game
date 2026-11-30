const cards = document.querySelectorAll('.card');
const slots = document.querySelectorAll('.slot');
const checkButton = document.querySelector('#check')
let selectedCard = null;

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
            if (slot.placedCard) {
                slot.placedCard.hidden = false;
            }
            slot.textContent = selectedCard.textContent;
            slot.placedCard = selectedCard;
            selectedCard.classList.remove('selected');
            selectedCard.hidden = true;
            selectedCard = null;
        } else if (slot.placedCard) {
            slot.placedCard.hidden = false;
            slot.textContent = 'Empty';
            slot.placedCard = null;
        }
    });
});

checkButton.addEventListener('click', () => {
    const resultDisplay = document.querySelector('#result');
    let score = 0;
    slots.forEach(slot => {
        if (slot.placedCard) {
            if (slot.dataset.layer === slot.placedCard.dataset.layer) {
                score++;
            }
        }
    });
    resultDisplay.textContent = `You got ${score} out of ${cards.length} correct!`;
});