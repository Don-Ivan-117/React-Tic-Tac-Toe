let isPlayerOne = true;
let cells = document.getElementsByClassName("cell");

for(let i=0; i < cells.length; i++){
    cells[i].addEventListener('click', userMove);
}

function userMove(e){
    let cellvalue = e.target.innerHTML; // Obtiene el valor de la celda (vacio, x , o)
    if(!cellvalue.length){// Si el valor de la celda no tiene contenido, permite jugar
        e.target.innerHTML = isPlayerOne? 'x': 'o';
        isPlayerOne = !isPlayerOne;

        checkline(0, 1, 2);
        checkline(3, 4, 5);
        checkline(6, 7, 8);
        checkline(0, 3, 6);
        checkline(1, 4, 7);
        checkline(2, 5, 8);
        checkline(0, 4, 8);
        checkline(6, 4, 2);
    }
}

// Verifica los combinaciones de indices ganadores del tablero
function checkline(c1, c2, c3){
    if(
        cells[c1].innerHTML.length && // verifica que no este vacio ( que ahi haya un x u o)
        cells[c1].innerHTML == cells[c2].innerHTML && // comprueba que los valores de la celda 1 y 2 sean los mismos
        cells[c2].innerHTML == cells[c3].innerHTML // // comprueba que los valores de la celda 2 y 3 sean los mismos
    ){
        showWinner(cells[c1].innerHTML)
        setTimeout(resetGame, 1500)
    }
}

function resetGame(){
    for(let i= 0; i < cells.length; i++){
        cells[i].innerHTML = null;
    }
    document.querySelector('#results').innerHTML = "";
}

function showWinner(player){
    document.querySelector('#results').innerHTML = player + " win";
}

