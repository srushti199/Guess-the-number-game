'use strict';
const  number = document.querySelector('.number');
const checkbtn = document.querySelector('.check');
const message = document.querySelector('.message');
const guess = document.querySelector('.guess');
const highscore = document.querySelector('.highscore');
const againbtn = document.querySelector('.again');
let score = document.querySelector('.score');



let secreteNo = Math.trunc(Math.random()*20)+1; 
let totalScore=20;
let highscoreValue = 0;



checkbtn.addEventListener('click',()=>{

    let guessedValue = Number(guess.value);
    // When there is no input
    if(!guessedValue){

        message.textContent = " Enter valid number";

    }

    // When player wins

    else if( guessedValue === secreteNo ){

        message.textContent = "🏆 you win the game ";
        number.textContent = secreteNo;

        document.body.style.backgroundColor = '#60b347';

        if(highscoreValue < totalScore) {

            highscoreValue = totalScore;
            highscore.textContent = highscoreValue ;

        }
    }

    // When guess is wrong

    else if( guessedValue != secreteNo){
        if( totalScore > 1 ){

            guessedValue > secreteNo ?  message.textContent= "📈 Too high...." : message.textContent = "📉 Too low....";
            totalScore--;
            score.textContent = totalScore;

        }
        else{

            document.body.style.backgroundColor = "#f03030ff";
            message.innerText = "😔 You lost the game";
            totalScore--;
            score.textContent = totalScore;
        }
    }
})



//when player wants to play again .
againbtn.addEventListener('click',()=>{

    totalScore = 20;
    secreteNo = Math.trunc(Math.random()*20)+1; 
    score.innerText = totalScore;
    number.textContent = '?';
    document.body.style.backgroundColor = '#222' ;
    guess.value = ' ';


})