//Variables for buttons

let Ebutton = document.getElementById("Eb");
let Mbutton = document.getElementById("Mb");
let Hbutton = document.getElementById("Hb");

let EGame = document.getElementById("Egame");
let MGame = document.getElementById("Mgame");
let HGame = document.getElementById("Hgame");

//Functions for change

function easygame()  {
    EGame.style.display = "block";
    MGame.style.display = "none";
    HGame.style.display = "none";
}
function mediumgame()  {
    EGame.style.display = "none";
    MGame.style.display = "block";
    HGame.style.display = "none";
}
function hardgame()  {
    EGame.style.display = "none";
    MGame.style.display = "none";
    HGame.style.display = "block";
}

//Button functions

Ebutton.addEventListener("click", easygame);
Mbutton.addEventListener("click", mediumgame);
Hbutton.addEventListener("click", hardgame);