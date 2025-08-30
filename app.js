let userScore = 0;
 let computerScore = 0;
 let userChoice;
 const choices = ['rock' , 'paper' , 'scissors'];
const emojis = {
    'rock' :  '👊🏾'  ,
    'paper' : '📝',
   'scissors': '✂️'
    }
    //JSON= JavaSCript Object Notation fullform.
    function playGame() {
        const compChoice =choices[Math.floor(Math.random()*3)];
        let result =''; //Empty string is wjh s di qk is ki value ik string format m aayegi.
    
    if (userChoice===compChoice){
        result = `It's a tie! 🤝's a tie! 🤝`;
    } 
    else if((userChoice=== 'rock' && compChoice === 'scissors')||
(userChoice=== 'paper' && compChoice === 'rock')||
(userChoice=== 'scissors' && compChoice === 'paper')){
    result = `You Win! 🎉 You Chose ${emojis[userChoice]} & computer Chose ${emojis[compChoice]}.`;
    userScore++;
} else{
    result = `Computer wins! 🤖 computer chose ${emojis[compChoice]} and You Chose ${emojis[userChoice]}.`;
    computerScore++;
}
document.getElementById('result').innerHTML = result;
document.getElementById('score').innerHTML = `Score: You - ${userScore}, Computer - ${computerScore}`;
}


 