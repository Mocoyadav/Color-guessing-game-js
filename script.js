const colorCodeContainer = document.getElementById("color-code");
const optionContainer = document.getElementById("option-container");
const scoreCont =  document.getElementById('score')
let randomcolr = null;
let score = 0;

function generateRandomNumberBetween(min,max){
     return min + Math.floor(Math.random()*(max-min +1))       
}

function generateRandomColorRGB() {
    const red = generateRandomNumberBetween(0,255);
    const green = generateRandomNumberBetween(0,255);
    const blue = generateRandomNumberBetween(0,255)
    return `rgb(${red}, ${green}, ${blue})`;
}
function incrementScore(){

    score += 1;
    scoreCont.innerText=score;
   
}

function validateResult(el) {
    
    const selectedColor = el.target.style.backgroundColor;
    if(selectedColor === randomcolr){
        incrementScore();

    } else{
        score = 0;
        scoreCont.innerText = score;
    }
    window.localStorage.setItem('score',score)
    startGame();
}

function startGame() {
    score = Number(window.localStorage.getItem('score')) ?? 0;
    scoreCont.innerText = score;
    optionContainer.innerHTML = null;
    randomcolr = generateRandomColorRGB();
    colorCodeContainer.innerText = randomcolr;

    const ansIndex = generateRandomNumberBetween(0,5);

    for(let i= 0; i<6; i++){
        const div = document.createElement('div');
        div.addEventListener('click',validateResult);
        div.style.backgroundColor = i === ansIndex ? randomcolr: generateRandomColorRGB();
        optionContainer.append(div);
    }

}
window.addEventListener('load', () => startGame())
