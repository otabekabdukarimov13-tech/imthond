// Dark mode
document.getElementById("themeToggle").onclick=()=>{
document.body.classList.toggle("dark");
};

// Scroll progress
window.onscroll=()=>{
let winScroll=document.body.scrollTop||document.documentElement.scrollTop;
let height=document.documentElement.scrollHeight-document.documentElement.clientHeight;
let scrolled=(winScroll/height)*100;
document.getElementById("progressBar").style.width=scrolled+"%";
};

// Counter
document.querySelectorAll(".counter").forEach(counter=>{
counter.innerText="0";
let update=()=>{
let target=+counter.dataset.target;
let c=+counter.innerText;
let inc=target/100;
if(c<target){
counter.innerText=Math.ceil(c+inc);
setTimeout(update,20);
}else{counter.innerText=target;}
};
update();
});

// Quiz
function answer(correct){
let res=document.getElementById("quizResult");
res.textContent=correct?"Правильно!":"Неправильно!";
}

// FAQ
function toggleFAQ(el){
let p=el.nextElementSibling;
p.style.display=p.style.display==="block"?"none":"block";
}

// Form
document.getElementById("contactForm").onsubmit=(e)=>{
e.preventDefault();
alert("Сообщение отправлено!");
};

const quizData = [
{
question: "Лёд тает — это?",
answers:["Физическое изменение","Химическое изменение","Ничего не происходит","Не знаю"],
correct:0
},
{
question:"Разрезание бумаги — это?",
answers:["Физическое изменение","Химическое изменение","Реакция","Не знаю"],
correct:0
},
{
question:"Вода кипит — это?",
answers:["Физическое изменение","Химическое изменение","Взрыв","Не знаю"],
correct:0
},
{
question:"Сжигание бумаги — это?",
answers:["Химическое изменение","Физическое изменение","Смешанное","Не знаю"],
correct:0
},
{
question:"Растворение сахара в воде — это?",
answers:["Физическое изменение","Химическое изменение","Физико-химическое","Не знаю"],
correct:0
},
{
question:"Испарение спирта — это?",
answers:["Физическое изменение","Химическое изменение","Реакция","Не знаю"],
correct:0
},
{
question:"Сгибание металла — это?",
answers:["Физическое изменение","Химическое изменение","Реакция","Не знаю"],
correct:0
},
{
question:"Окисление железа — это?",
answers:["Химическое изменение","Физическое изменение","Реакция","Не знаю"],
correct:0
},
{
question:"Лёд замерзает — это?",
answers:["Физическое изменение","Химическое изменение","Взрыв","Не знаю"],
correct:0
},
{
question:"Растворение соли в воде — это?",
answers:["Физическое изменение","Химическое изменение","Реакция","Не знаю"],
correct:0
},
];

let currentQuestion=0;
const questionEl=document.getElementById("question");
const answersEl=document.querySelectorAll(".answerBtn");
const resultEl=document.getElementById("quizResult");
const nextBtn=document.getElementById("nextBtn");

function loadQuestion(){
let q=quizData[currentQuestion];
questionEl.textContent=q.question;
answersEl.forEach((btn,i)=>{
btn.textContent=q.answers[i];
btn.disabled=false;
btn.style.background="#2563eb";
btn.style.color="white";
});
resultEl.textContent="";
}

answersEl.forEach((btn,i)=>{
btn.addEventListener("click",()=>{
if(i===quizData[currentQuestion].correct){
resultEl.textContent="Правильно!";
btn.style.background="green";
}else{
resultEl.textContent="Неправильно!";
btn.style.background="red";
}
answersEl.forEach(b=>b.disabled=true);
});
});

nextBtn.addEventListener("click",()=>{
currentQuestion++;
if(currentQuestion>=quizData.length){
questionEl.textContent="Тест завершен!";
answersEl.forEach(b=>b.style.display="none");
nextBtn.style.display="none";
resultEl.textContent="";
}else{
loadQuestion();
}
});

loadQuestion();


document.addEventListener("DOMContentLoaded", () => {
  const quizData = [
    {question:"Лёд тает на солнце — это?", answers:["Физическое изменение","Химическое изменение"], correct:0},
    {question:"Соль растворяется в воде — это?", answers:["Физическое изменение","Химическое изменение"], correct:0},
    {question:"Сжигание бумаги — это?", answers:["Химическое изменение","Физическое изменение"], correct:0},
  ];

  let currentQuestion = 0;
  const questionEl = document.getElementById("question");
  const answersContainer = document.getElementById("answers");
  const resultEl = document.getElementById("quizResult");
  const nextBtn = document.getElementById("nextBtn");

  function loadQuestion() {
    const q = quizData[currentQuestion];
    questionEl.textContent = q.question;
    answersContainer.innerHTML = "";
    q.answers.forEach((ans, i) => {
      const btn = document.createElement("button");
      btn.textContent = ans;
      btn.className = "answerBtn";
      btn.addEventListener("click", () => selectAnswer(i, btn));
      answersContainer.appendChild(btn);
    });
    resultEl.textContent = "";
  }

  function selectAnswer(index, btnClicked) {
    const correct = quizData[currentQuestion].correct;
    const buttons = document.querySelectorAll(".answerBtn");
    buttons.forEach((btn, i) => {
      btn.disabled = true;
      if(i === correct) btn.style.background="green";
      if(i===index && i!==correct) btn.style.background="red";
    });
    resultEl.textContent = index === correct ? "Правильно!" : "Неправильно!";
  }

  nextBtn.addEventListener("click", () => {
    currentQuestion++;
    if(currentQuestion >= quizData.length){
      questionEl.textContent="Тест завершен!";
      answersContainer.innerHTML="";
      nextBtn.style.display="none";
      resultEl.textContent="";
    } else {
      loadQuestion();
    }
  });

  loadQuestion();
});