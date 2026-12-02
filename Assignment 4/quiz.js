var quizQuestions = [
  { question: "What does HTML stand for?", answer: "hypertext markup language" },
  { question: "Which keyword is used to make a constant in JavaScript?", answer: "const" },
  { question: "What is 5 + 3 * 2?", answer: "11" },
  { question: "Which method makes a string lowercase?", answer: "tolowercase" },
  { question: "Which language is used to style web pages?", answer: "css" }
];

function runQuiz() {
  var score = 0;

  for (var i = 0; i < quizQuestions.length; i++) {
    var userAnswer = prompt(quizQuestions[i].question);
    userAnswer = userAnswer.toLowerCase().trim();

    if (userAnswer === quizQuestions[i].answer) {
      score = score + 1;
      alert("Correct!");
    } else {
      alert("Wrong! The correct answer is " + quizQuestions[i].answer);
    }
  }

  alert("Your score is " + score + " out of " + quizQuestions.length);
}

runQuiz();
