# OSI Model Game
A browser-based definition-matching game designed to help with learning the OSI Model, play it ![here](https://bladeex.github.io/osi-model-game/)!

<img src="img/game-screenshot.png" alt="Screenshot of the OSI Model Game" width="600">

## Note on Definitions
I used simplified definitions for each layer, because real protocols don't always perfectly map onto one OSI layer.

## How to Play
To play the game: 
1. Drag definition cards from the bottom of the page into the empty layer slots. 
    - Clicking a definition card followed by clicking an empty layer slot will also move the definition.
2. Click the green "Check answers" button to see the number of definitions you matched correctly. Correct answers lock in place, incorrect answers return to the definition list below.
3. Now either reset the game using the reset button (which also reshuffles the definition cards), or continue the game from the current point if you didn't get 7/7 correct answers.

## How to run Locally
The project can be easily locally hosted from the project folder (requires Python 3):
1. Run `python3 -m http.server 8000 --bind 127.0.0.1`
2. Open "http://localhost:8000" on a web browser

You can press CTRL+C in the terminal to stop the server at any time.

## Tech Used
The project is built without frameworks using:
- HTML
- CSS
- JavaScript

## What I Learned
This project helped me:
- Brush off some Git and JavaScript cobwebs
- Learn how to dynamically create HTML elements with JavaScript
- Revise the OSI model
- Practice HTML and CSS

## Future Ideas
### Potential Next Steps for this Project
Potential next steps for this project could include:
- Add more modes (e.g. match the protocol to the layer)
- Add a score history with localStorage
- Add an encapsulation view showing the layers of the model

### Beyond this Project
This project was simply meant to show my understanding of the OSI model by applying it to a game. However it has inspired me to potentially make a larger 'cybersecurity/networking theory gamified learning project', where you could log in with an account and have a history of high-scores, potentially even a weekly or daily leaderboard where you can see other users' scores too. This would be a full-stack project, with a frontend, a backend (FastAPI or similar) and a database such as PostgreSQL.