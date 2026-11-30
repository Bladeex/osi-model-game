const cards = document.querySelectorAll('.card');
const slots = document.querySelectorAll('.slot');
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
            slot.textContent = selectedCard.textContent;
            selectedCard.classList.remove('selected');
            selectedCard = null;
        }
    });
});