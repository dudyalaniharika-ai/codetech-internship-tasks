const questions = [

{
question:"What does HTML stand for?",
answers:["Hyper Text Markup Language","High Text Machine Language","Hyperlink Mark Language","None"],
correct:0
},

{
question:"Which language is used for styling websites?",
answers:["Python","HTML","CSS","C++"],
correct:2
},

{
question:"Which language makes websites interactive?",
answers:["JavaScript","Java","C","Python"],
correct:0
}

];

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;

const questionElement = document.getElementById("question");
const buttons = document.querySelectorAll(".btn");
const nextButton = document.getElementById("next-btn");
const scoreDisplay = document.getElementById("score");
const downloadBtn = document.getElementById("download-btn");
const timerElement = document.getElementById("timer");
const welcome = document.getElementById("welcome");

const username = localStorage.getItem("quizUser");

welcome.innerText = "Welcome " + username;

function startTimer(){

timeLeft = 15;

timerElement.innerText = timeLeft;

updateTimerColor();

timer = setInterval(function(){

timeLeft--;

timerElement.innerText = timeLeft;

updateTimerColor();

if(timeLeft === 0){

clearInterval(timer);

buttons.forEach(btn => btn.disabled = true);

}

},1000);

}

function updateTimerColor(){

timerElement.classList.remove("green","orange","red");

if(timeLeft > 10){

timerElement.classList.add("green");

}
else if(timeLeft > 5){

timerElement.classList.add("orange");

}
else{

timerElement.classList.add("red");

}

}

function loadQuestion(){

clearInterval(timer);

startTimer();

let q = questions[currentQuestion];

questionElement.innerText = q.question;

buttons.forEach((button,index)=>{

button.innerText = q.answers[index];

button.classList.remove("correct","wrong");

button.disabled = false;

button.onclick = function(){

clearInterval(timer);

buttons.forEach(btn => btn.disabled = true);

if(index === q.correct){

button.classList.add("correct");

score++;

}else{

button.classList.add("wrong");

buttons[q.correct].classList.add("correct");

}

}

});

}

nextButton.onclick = function(){

currentQuestion++;

if(currentQuestion < questions.length){

loadQuestion();

}
else{

questionElement.innerText = "Quiz Completed";

scoreDisplay.innerText = username + " Score: " + score + " / " + questions.length;

localStorage.setItem("quizScore", score + " / " + questions.length);

downloadBtn.style.display = "block";

timerElement.style.display = "none";

}

}

function downloadCertificate(){

window.location.href = "certificate.html";

}

loadQuestion();