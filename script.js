
let femaleQuestions = [

"Does she feel proud to have you in her life?",
"Does she stay with you during difficult times, not just happy moments?",
"Does she forgive your mistakes and help you become a better person?",
"Does she pray or wish for your happiness and success?",
"Even when she is angry, does she still care about your feelings?",
"Does she genuinely care for you?",
"Does she make time for you even when she is busy?",
"Does she trust you when you talk to female friends?",
"Does she expect you not to talk to other girls?",
"Does she apologize when she makes a mistake?",
"Does she trust you without checking your phone or social media?",
"Does she make you feel emotionally safe and understood?",
"Would she cry or deeply feel sad if she lost you?",
"Does she stay with you and try to solve problems instead of leaving after arguments?",
"Is she loyal and faithful to you?"

];

let maleQuestions = [

"Does he genuinely care for you?",
"Does he make time for you even when busy?",
"Does he trust you when you talk to male friends?",
"Does he expect you not to talk to other boys?",
"Does he support your dreams and career goals?",
"Does he apologize when he makes a mistake?",
"Does he treat you with respect during arguments?",
"Does he make you feel valued and important?",
"Does he trust you without checking your phone?",
"Does he make you feel emotionally safe?",
"Is he hardworking to provide happiness and a better future for both of you?",
"Would he cry or deeply feel sad if he lost you?",
"Does he stay with you and try to solve problems instead of leaving after arguments?",
"Is he loyal and faithful to you?",
"Even if he doesn't always show it, do you believe you are important to him?"

];

function showQuestions(){

let yourName=document.getElementById("yourName").value;
let partnerName=document.getElementById("partnerName").value;

if(yourName=="" || partnerName==""){
alert("Please enter names ❤️");
return;
}

document.getElementById("details").style.display="none";
document.getElementById("quiz").style.display="block";

let partnerGender=document.getElementById("partnerGender").value;

let questions;

if(partnerGender=="Female")
questions=femaleQuestions;
else
questions=maleQuestions;

let form=document.getElementById("questionForm");

questions.forEach((q,index)=>{

form.innerHTML+=`

<div class="question">

<h3>${index+1}. ${q}</h3>

<select id="q${index}">
<option value="" selected disabled>Select an answer</option>
<option value="5">Yes</option>
<option value="3">Sometimes</option>
<option value="1">No</option>
<option value="0">Never</option>
</select>

</div>

`;

});

}

function calculateScore(){

let total=0;

for(let i=0;i<15;i++){

let answer=document.getElementById("q"+i).value;

if(answer==""){
alert("Please answer all questions ❤️");
return;
}

total+=parseInt(answer);

}

let percent=Math.round((total/75)*95);

let message="";

if(percent>=85)
message="❤️ Excellent Match";
else if(percent>=70)
message="💕 Strong Compatibility";
else if(percent>=55)
message="😊 Good Compatibility";
else if(percent>=40)
message="🤔 Needs More Understanding";
else
message="💔 Low Compatibility";

let yourName=document.getElementById("yourName").value;
let partnerName=document.getElementById("partnerName").value;

document.getElementById("result").innerHTML=

`
<h1>${yourName} ❤️ ${partnerName}</h1>

<h1>${percent}%</h1>

<h2>${message}</h2>
`;

}

