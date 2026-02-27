// buttons
const btnroll = document.querySelector(".btn--roll");
const btnNew = document.querySelector(".btn--new");
const btnhold = document.querySelector(".btn--hold");

// dice image
const diceImg = document.querySelector(".dice");
diceImg.style.display = 'none'

// variables
let currentScore = 0
let activePlayer = 0
let score = [0, 0]
let gamaOver = true

const switchPlayer = () => {
    currentScore = 0
    document.getElementById(`current--${activePlayer}`).textContent = currentScore 
    activePlayer = activePlayer === 0 ? 1 : 0
    document.querySelector('.player--0').classList.toggle('player--active')
    document.querySelector('.player--1').classList.toggle('player--active')
}

btnroll.addEventListener('click', () =>{
if (gamaOver){diceImg.style.display = 'block'

const random =Math.floor(Math.random() * 6 +1)
diceImg.src = `./dice-${random}.png`

if (random !== 1) {
    currentScore += random
document.getElementById(`current--${activePlayer}`).textContent = currentScore 
}else {
    switchPlayer()
}}
})


// hold score

btnhold.addEventListener('click',()=>{
   if (gamaOver){
   score[activePlayer] += currentScore
    document.getElementById(`score--${activePlayer}`).textContent = score[activePlayer]
   

    if (score[activePlayer] >=20) {
        document.querySelector(`.player--${activePlayer}`).classList.add('player--winner')
        gamaOver = false
    }else {
        switchPlayer()
    }
    }
    // currentScore = 0
    // document.getElementById(`current--${activePlayer}`).textContent = currentScore 
    // activePlayer = activePlayer === 0 ? 1 : 0
    // document.querySelector('.player--0').classList.toggle('player--active')
    // document.querySelector('.player--1').classList.toggle('player--active')
})
// new gome
btnNew.addEventListener('click', () =>{
   currentScore = 0
   activePlayer = 0
   score = [0, 0]
   gamaOver = true
   document.getElementById(`current--0`).textContent = 0
   document.getElementById(`current--1`).textContent = 0
   document.getElementById(`score--0`).textContent = 0
   document.getElementById(`score--1`).textContent = 0
   document.querySelector('.player--0').classList.remove('player--winner')
   document.querySelector('.player--1').classList.remove('player--winner')
   document.querySelector('.player--0').classList.add('player--active')
})