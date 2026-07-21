const riddles = [

{
question:"1. How many colors are there in a rainbow?",
answer:"7",
digit:"7"
},

{
question:"2. What animal says 'Meow'?",
answer:"cat",
digit:"3"
},

{
question:"3. What has keys but can't open doors?",
answer:"keyboard",
digit:"8"
},

{
question:"4. What color is the sun usually drawn as?",
answer:"yellow",
digit:"5"
}

];

let current = 0;
let code = "";

const question = document.getElementById("question");
const message = document.getElementById("message");
const digit = document.getElementById("digit");
const answer = document.getElementById("answer");

question.innerHTML = riddles[0].question;

function checkAnswer(){

let user = answer.value.trim().toLowerCase();

if(user == riddles[current].answer){

code += riddles[current].digit;

message.innerHTML = "✅ Correct!";

digit.innerHTML = "Your digit is: " + riddles[current].digit;

answer.value = "";

current++;

if(current < riddles.length){

setTimeout(function(){

question.innerHTML = riddles[current].question;

message.innerHTML = "";

digit.innerHTML = "";

},1500);

}else{

question.innerHTML = "Excellent! Now enter the secret code below.";

answer.style.display = "none";

message.innerHTML = "";

}

}else{

message.innerHTML = "❌ Wrong answer. Try again.";

}

}

function unlock(){

let userCode =
document.getElementById("c1").value +
document.getElementById("c2").value +
document.getElementById("c3").value +
document.getElementById("c4").value;

if(userCode == code){

document.getElementById("lock").innerHTML = "🔓";

document.getElementById("result").innerHTML =
"🎉 Congratulations! You unlocked the lock!";

}else{

alert("Wrong code!");

}

}