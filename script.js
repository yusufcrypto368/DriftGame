const play = document.getElementById("play");
const game = document.getElementById("game");
const menu = document.getElementById("menu");

play.onclick = () => {
    menu.style.display = "none";
    game.style.display = "block";
    alert("Mini Drift Racer'a Hoş Geldin!");
};
