let firstPlayer = prompt("Enter first player's name: ");
let SecondPlayer = prompt("Enter second player's name: ");

const rollBtn = document.getElementById("rollBtn");
const sumArea1 = document.getElementById('sumArea1');
const sumArea2 = document.getElementById('sumArea2');
const Player1 = document.getElementById('Player1');
const Player2 = document.getElementById('Player2');
const dcinp = document.getElementById("diceCount");
const themeToggle = document.getElementById("themeToggle");
const dicerea1 = document.getElementById('diceArea1');
const dicearea2 = document.getElementById('diceArea2');
const win = document.getElementById('Win-area');

Player1.textContent = firstPlayer;
Player2.textContent = SecondPlayer;

// Theme toggle functionality
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

rollBtn.onclick = () => {
    const count = parseInt(dcinp.value);
    if (isNaN(count) || count < 1 || count > 6) {
        alert(`Please, enter a number between 1 and 6`);
        return;
    }

    dicerea1.innerHTML = "";
    dicearea2.innerHTML = "";
    sumArea1.innerHTML = "";
    sumArea2.innerHTML = "";


  let total1 = 0;
  let total2 = 0;


  for (let i = 0; i < count; i++) {
    let roll = Math.floor(Math.random() * 6) + 1;
    total1 += roll;

    let img = `<img src="https://cdn2.iconfinder.com/data/icons/dice-roll/100/dice_${roll}-512.png">`;
    dicerea1.innerHTML += img;
  }

   for (let i = 0; i < count; i++) {
    let roll = Math.floor(Math.random() * 6) + 1;
    total2 += roll;

    let img = `<img src="https://cdn2.iconfinder.com/data/icons/dice-roll/100/dice_${roll}-512.png">`;
    dicearea2.innerHTML += img;
  }

  sumArea1.textContent = `Total: ${total1}`;
  sumArea2.textContent = `Total: ${total2}`;


// Winner = () => { if (total1 === total2) {
//     win.innerHTML = `<h1>Draw!</h1>`;
// } else if (total1 > total2) {
//     win.innerHTML = `<h1>${firstPlayer} wins!</h1>`;
// } else {
//     win.innerHTML = `<h1>${SecondPlayer} wins!</h1>`;
// }
// }

setTimeout(function(){
    if (total1 === total2) {
    win.innerHTML = `<h1>Draw!</h1>`;
} else if (total1 > total2) {
    win.innerHTML = `<h1>${firstPlayer} wins!</h1>`;
} else {
    win.innerHTML = `<h1>${SecondPlayer} wins!</h1>`;
}
}, 1000);


};