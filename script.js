"use strict";

const board = document.getElementsByClassName("board");
const ruutu = document.getElementsByClassName("ruutu");
let currentPlayer = "X"

for(let i = 0; i < ruutu.length; i++){
    ruutu[i].addEventListener('click', () => {
        if(ruutu[i].textContent !== ''){
            return
        }
        ruutu[i].textContent = currentPlayer;
    })
} 