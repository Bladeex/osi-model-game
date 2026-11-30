const cards = document.querySelectorAll('.card');
const slots = document.querySelectorAll('.slot');
let selectedCard = null;

cards.forEach(card => {
    card.addEventListener('click', () => {
        selectedCard = card;
        console.log(selectedCard.textContent);
    });
});

slots.forEach(slot => {
    slot.addEventListener('click', () => {
        if (selectedCard !== null) {
            slot.textContent = selectedCard.textContent;
            selectedCard = null;
            slot = null;
        }
    });
});