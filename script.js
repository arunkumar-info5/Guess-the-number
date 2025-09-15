const user_input = document.querySelector('#guess_number')
const button = document.querySelector('.submit_button')
let remainingGuesses = document.getElementById('remainingGuesses')
let container = document.querySelector('.container')
let messageUI = document.getElementById('message')
let guessCount = 1
let random_number = parseInt(Math.random()*100)+1
console.log(random_number);
let start_game = true;

user_input.addEventListener('keydown',(e)=>{
    if (e.key === 'Enter') {
        // e.preventDefault()
        button.click();
    }
})
button.addEventListener('click',()=>{
    let guess = parseInt(user_input.value)
    console.log(guess);
    console.log(typeof(guess));
    
    validate_guess(guess)

    
})

function validate_guess(guess) {
    if (isNaN(guess) || guess<1 || guess >100) {
        alert('Enter a valid number.')
    }
    else{
        if (guessCount === 10) {
            displayMessage(`Game over: Random number was ${random_number}`)
            update_ui(guess)
            endGame()
        } else {
            update_ui(guess)
            checkGuess(guess)
        }
    }
}

function checkGuess(guess) {
    if (guess === random_number) {
        displayMessage('You guessed it right')
        endGame()
    }
    else if(guess > random_number){
        displayMessage('Number is too high')
    }
    else if (guess < random_number) {
        displayMessage('Number is too low')
    }
}

function update_ui(guess) {
    user_input.value = ''
    remainingGuesses.innerHTML = 10-guessCount
    guessCount++
}

function displayMessage(message){
    messageUI.innerHTML = message
}

function endGame(){
    let start_button = document.createElement('div')
    start_button.id = 'start_button'
    start_button.innerHTML = 'Restart';
    container.appendChild(start_button)
    user_input.setAttribute('disabled','')
    start_game = false;

    new_game()
}
function new_game(){
    let start_button = document.getElementById('start_button')
    start_button.addEventListener('click',(e)=>{
        message.innerHTML = 'Make your first guess!'
        remainingGuesses.innerHTML = '10'
        random_number = parseInt(Math.random()*100)+1
        guessCount = 1;
        user_input.removeAttribute('disabled')
        start_button.remove()
    })
}