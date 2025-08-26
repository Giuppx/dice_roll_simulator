const btnDiceRoll = document.getElementById('btn_dice_roll');
const dice = document.getElementById('dice');
const rollHisotory = document.getElementById('dice_roll_history');
const diceFaces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
let randomDice = diceFaces[Math.floor(Math.random() * diceFaces.length)];

dice.innerText = randomDice;



btnDiceRoll.addEventListener('click', () => {
    const liRoll = document.createElement('li');
    const pLabel = document.createElement('p');
    const pDice = document.createElement('p');
    const label = 'Roll:'

    let randomDice = diceFaces[Math.floor(Math.random(0) * diceFaces.length)];

    dice.classList.add('roll');

    setTimeout(() => {
        dice.classList.remove('roll');
        pLabel.innerText = label;
        pDice.innerText = randomDice;

        liRoll.appendChild(pLabel);
        liRoll.appendChild(pDice);

        dice.innerText = randomDice;

        rollHisotory.appendChild(liRoll);
    }, 1000);

});