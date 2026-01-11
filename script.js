const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: "Paris"
  },
  {
    question: "Which language is used for web apps?",
    options: ["Python", "JavaScript", "C++", "Java"],
    answer: "JavaScript"
  },
  {
    question: "Who developed Java?",
    options: ["James Gosling", "Dennis Ritchie", "Bjarne Stroustrup", "Guido van Rossum"],
    answer: "James Gosling"
  }
];
let currentIndex = 0;
let score = 0;

let problem = document.querySelector('#questions');
let option = document.querySelectorAll('.my-button');
let result = document.querySelector('.result');
let nextbtn = document.querySelector('#next-btn');

const showQuestion = () => {
  let currentQuestion = questions[currentIndex];
  let optionIndex = 0;
  problem.innerHTML = currentQuestion['question'];
  option.forEach((btn, index) => {
    btn.textContent = currentQuestion['options'][index]
    btn.onclick = () => checkResult(btn.textContent);
  })
}

let checkResult = (text) => {
  let ans = questions[currentIndex].answer;
  if (text === ans) {
    score++;
    result.innerHTML = 'Correct Answer'
  } else {
    result.innerHTML = 'Wrong Answer'
  }
}

nextbtn.addEventListener('click',()=>{
  currentIndex++;
  if(currentIndex<questions.length){
    showQuestion();
  }else{
    problem.innerHTML='Quiz Finished!';
    document.querySelector('.options').style.display='none';
    nextbtn.style.display='none';
    result.innerHTML=score;
  }
})

showQuestion();