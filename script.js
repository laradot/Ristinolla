const board = document.getElementById('board');
const squares = document.getElementsByClassName('ruutu');
const turn = document.getElementById('vuoro');
const button = document.getElementById('playAgain');
const modal = document.getElementById('GameOverModal');
const winner = document.getElementById('winner')
const players = ['X', 'O'];
let currentPlayer = players[0];

const winning_combinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

for(let i = 0; i < squares.length; i++) {
    squares[i].addEventListener('click', () => {
        if(squares[i].textContent !== ''){
            return
        };
        squares[i].textContent = currentPlayer;
        if (checkWin()) {
            winner.textContent = `Voittaja on ${currentPlayer}!`;
            playAgain();
        } 
        if (checkDraw()) {
            winner.textContent = `Peli päättyi tasapeliin!`;
            playAgain();
        }
        currentPlayer = (currentPlayer === players[0]) ? players[1] : players[0];
        if (currentPlayer === players[1]) {
            turn.textContent = 'O:n vuoro';
        } else {
            turn.textContent = 'X:n vuoro';
        }
    });
};

function checkWin() {
    for (let combination of winning_combinations) {
        const [a, b, c] = [combination[0], combination[1], combination[2]];
        if (squares[a].textContent === currentPlayer && squares[b].textContent === currentPlayer && squares[c].textContent === currentPlayer) {
            console.log('Winner');
            return true
        }
    } return false
}

function checkDraw() {
    for (let i = 0; i < squares.length; i++) {
        if (squares[i].textContent === '') {
            return false
        }
    } return true
}

function playAgain() {

    modal.classList.add('show');

    button.addEventListener("click", () => {
        location.reload();
        modal.classList.remove('show');
    })
}
