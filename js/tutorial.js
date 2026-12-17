// Coming Soon
function comingSoon(event, language) {
    event.preventDefault();
    alert(language + "  is coming soon!");
}


function openSectionFromURL() {
  // Read the ID from the URL.
  const id = decodeURIComponent(
    window.location.hash.substring(1)
  );

  if (!id) return;

  const section = document.getElementById(id);

  if (!section) {
    console.warn("Section ID not found:", id);
    return;
  }

  // Show the requested section and hide other tab sections.
  document.querySelectorAll(".tabcontent").forEach(function (tab) {
    tab.style.display = "none";
  });

  section.style.display = "block";

  // Activate the matching tab button, if one exists.
  document.querySelectorAll(".tablinks").forEach(function (button) {
    button.classList.remove("active");

    const onclickValue = button.getAttribute("onclick");

    if (
      onclickValue &&
      onclickValue.includes(id)
    ) {
      button.classList.add("active");
    }
  });

  // Scroll to the requested section.
  section.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

// Run after the HTML page has loaded.
window.addEventListener("DOMContentLoaded", function () {
  openSectionFromURL();
});

// Also handle changes to the URL hash.
window.addEventListener("hashchange", openSectionFromURL);



//html 
const infoBox = document.querySelector('.info_box');
  const quitBtn1 = document.getElementById('quitBtn1');
  const continueBtn = document.getElementById('continueBtn');
  const quizBox = document.querySelector('.quiz_box');
  const resultBox = document.querySelector('.result_box');
  const restartBtn = document.getElementById('restartBtn');
  const quitBtn2 = document.getElementById('quitBtn2');
  const nextBtn = quizBox.querySelector('.next_btn');
  const timerSec = quizBox.querySelector('.timer_sec');
  const timeLine = quizBox.querySelector('.time_line');
  const queText = quizBox.querySelector('.que_text');
  const optionList = quizBox.querySelector('.option_list');
  const totalQue = quizBox.querySelector('.total_que');

  let currentQuestion = 0;
  let score = 0;
  let timer;
  let timeValue = 15;
  let timeLineInterval;
  let timeLineWidth = 0;
  let answered = false; // ✅ Used to prevent repeated actions

const questions = [
  {
    question: "What is HTML?",
    options: [
      "HTML describes the structure of a webpage",
      "HTML is the standard markup language mainly used to create web pages",
      "HTML consists of a set of elements that helps the browser how to view the content",
      "All of the mentioned"
    ],
    answer: 3,
    explanation: "HTML is the standard markup language mainly used to create web pages. HTML describes the structure and layout of a webpage. HTML consists of a series of elements that help the browser display content."
  },
  {
    question: "Who is the father of HTML?",
    options: ["Rasmus Lerdorf", "Tim Berners-Lee", "Brendan Eich", "Sergey Brin"],
    answer: 1,
    explanation: "Tim Berners-Lee is known as the father of HTML and the inventor of the World Wide Web."
  },
  {
    question: "HTML stands for __________",
    options: [
      "HyperText Markup Language",
      "HyperText Machine Language",
      "HyperText Marking Language",
      "HighText Marking Language"
    ],
    answer: 0,
    explanation: "HTML stands for HyperText Markup Language."
  },
  {
    question: "What is the correct syntax of doctype in HTML5?",
    options: [
      "</doctype html>",
      "<doctype html>",
      "<doctype html!>",
      "<!doctype html>"
    ],
    answer: 3,
    explanation: "The correct syntax for HTML5 doctype is <!doctype html>."
  },
  {
    question: "Which of the following is used to read an HTML page and render it?",
    options: ["Web server", "Web network", "Web browser", "Web matrix"],
    answer: 2,
    explanation: "A web browser reads and renders HTML pages."
  },
  {
    question: "Which of the following is not a difference between HTML and XHTML?",
    options: [
      "Charset in both html and xhtml is “text/html”",
      "Tags and attributes are case-insensitive in HTML but not in XHTML",
      "Special characters must be escaped using character entities in XHTML unlike HTML",
      "Charset in html is “text/html” where as in xhtml it is “application/xml+xhtml”"
    ],
    answer: 0,
    explanation: "HTML uses text/html while XHTML uses application/xml+xhtml, so 'a' is incorrect."
  },
  {
    question: "Which of the following tag is used for inserting the largest heading in HTML?",
    options: ["head", "<h1>", "<h6>", "heading"],
    answer: 1,
    explanation: "<h1> is used for the largest heading in HTML."
  },
  {
    question: "What is DOM in HTML?",
    options: [
      "Language dependent application programming",
      "Hierarchy of objects in ASP.NET",
      "Application programming interface",
      "Convention for representing and interacting with objects in html documents"
    ],
    answer: 3,
    explanation: "DOM stands for Document Object Model, which represents the HTML document structure as a tree."
  },
  {
    question: "In which part of the HTML metadata is contained?",
    options: ["head tag", "title tag", "html tag", "body tag"],
    answer: 0,
    explanation: "Metadata is placed within the <head> tag of an HTML document."
  },
  {
    question: "Which element is used to get highlighted text in HTML5?",
    options: ["<u>", "<mark>", "<highlight>", "<b>"],
    answer: 1,
    explanation: "<mark> is used for highlighting text."
  },
  {
    question: "Which of the following is not a HTML5 tag?",
    options: ["<track>", "<video>", "<slider>", "<source>"],
    answer: 2,
    explanation: "<slider> is not a valid HTML5 tag."
  },
  {
    question: "How do we write comments in HTML?",
    options: ["</…….>", "<!……>", "</……/>", "<…….!>"],
    answer: 1,
    explanation: "HTML comments are written using <!-- comment --> syntax."
  },
  {
    question: "Which of the following elements in HTML5 defines video or movie content?",
    options: ["<video>", "<movie>", "<audio>", "<media>"],
    answer: 0,
    explanation: "<video> is the correct tag to embed video content in HTML5."
  },
  {
    question: "Which of the following is not the element associated with the HTML table layout?",
    options: ["alignment", "color", "size", "spanning"],
    answer: 1,
    explanation: "'color' is not a layout-specific attribute for HTML tables."
  },
  {
    question: "Which element is used for styling HTML5 layout?",
    options: ["CSS", "jQuery", "JavaScript", "PHP"],
    answer: 0,
    explanation: "CSS (Cascading Style Sheets) is used for styling HTML elements."
  },
  {
    question: "Which HTML tag is used for making character appearance bold?",
    options: ["<u>content</u>", "<b>content</b>", "<br>content</br>", "<i>content</i>"],
    answer: 1,
    explanation: "<b> makes text bold."
  },
  {
    question: "Which HTML tag is used to insert an image?",
    options: [
      "<img url=“htmllogo.jpg” />",
      "<img alt=“htmllogo.jpg” />",
      "<img src=“htmllogo.jpg” />",
      "<img link=“htmllogo.jpg” />"
    ],
    answer: 2,
    explanation: "<img src=...> is the correct syntax to add images in HTML."
  },
  {
    question: "HTML is a subset of ___________",
    options: ["SGMT", "SGML", "SGME", "XHTML"],
    answer: 1,
    explanation: "HTML is a subset of SGML (Standard Generalized Markup Language)."
  },
  {
    question: "Which character is used to represent when a tag is closed in HTML?",
    options: ["#", "!", "/", "\\"],
    answer: 2,
    explanation: "A forward slash '/' is used to close HTML tags."
  },
    {
    question: "What is wrong with the code <br>?",
    options: ["nothing", "it should be </br>", "it should be <br \>", "it should be <br />"],
    answer: 0,
    explanation: "In HTML5, <br> is valid without a closing slash."
  }
];


quitBtn1.onclick = () => {
  window.location.href = "Quizz_lang.html"; // Replace with your desired page
};

quitBtn2.onclick = () => location.reload();

  continueBtn.onclick = () => {
    infoBox.classList.add('hide');
    quizBox.classList.remove('hide');
    startQuiz();
  };

  restartBtn.onclick = () => {
    resultBox.classList.add('hide');
    quizBox.classList.remove('hide');
    currentQuestion = 0;
    score = 0;
    startQuiz();
  };

  function startQuiz() {
    answered = false;
    showQuestion(currentQuestion);
    showQuestionCount(currentQuestion);
    startTimer(timeValue);
    startTimeLine();
  }

  nextBtn.onclick = () => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
      answered = false;
      showQuestion(currentQuestion);
      showQuestionCount(currentQuestion);
      startTimer(timeValue);
      startTimeLine();
    } else {
      showResult();
    }
    nextBtn.style.display = 'none';
  };

  function showQuestion(index) {
    clearInterval(timer);
    clearInterval(timeLineInterval);
    timeValue = 15;
    timerSec.textContent = timeValue;
    timeLine.style.width = '0%';
    timeLineWidth = 0;
    answered = false; // ✅ reset flag

    const q = questions[index];
    queText.textContent = (index + 1) + ". " + q.question;
    optionList.innerHTML = '';

    q.options.forEach((option, i) => {
      const optionDiv = document.createElement('div');
      optionDiv.className = 'option';
      optionDiv.textContent = option;
      optionDiv.setAttribute('data-index', i);
      optionDiv.onclick = () => optionSelected(optionDiv);
      optionList.appendChild(optionDiv);
    });

    nextBtn.style.display = 'none';
  }

  function optionSelected(selectedOption) {
    if (answered) return;
    answered = true;

    clearInterval(timer);
    clearInterval(timeLineInterval);

    const selectedIndex = Number(selectedOption.getAttribute('data-index'));
    const correctIndex = questions[currentQuestion].answer;

    const options = optionList.querySelectorAll('.option');
    options.forEach(opt => {
      opt.classList.add('disabled');
      opt.onclick = null;
    });

    if (selectedIndex === correctIndex) {
      selectedOption.classList.add('correct');
      score++;
    } else {
      selectedOption.classList.add('wrong');
      options[correctIndex].classList.add('correct');
    }

    showExplanation(currentQuestion);
    nextBtn.style.display = 'inline-block';
  }

  function autoSelectAnswer() {
    if (answered) return;
    answered = true;

    clearInterval(timer);
    clearInterval(timeLineInterval);

    const correctIndex = questions[currentQuestion].answer;
    const options = optionList.querySelectorAll('.option');

    options.forEach(opt => {
      opt.classList.add('disabled');
      opt.onclick = null;
    });

    options[correctIndex].classList.add('correct');
    showExplanation(currentQuestion);
    nextBtn.style.display = 'inline-block';
  }

  function showExplanation(index) {
    // Prevent adding multiple explanation divs
    if (!optionList.querySelector('.explanation')) {
      const explanationDiv = document.createElement('div');
      explanationDiv.className = 'explanation';
      explanationDiv.textContent = 'Explanation: ' + questions[index].explanation;
      optionList.appendChild(explanationDiv);
    }
  }

  function startTimer(time) {
    timer = setInterval(() => {
      timeValue--;
      timerSec.textContent = timeValue;
      if (timeValue <= 0) {
        clearInterval(timer);
        autoSelectAnswer();
      }
    }, 1000);
  }

  function startTimeLine() {
    timeLineWidth = 0;
    timeLine.style.width = '0%';
    timeLineInterval = setInterval(() => {
      timeLineWidth += 1;
      timeLine.style.width = timeLineWidth + '%';
      if (timeLineWidth >= 100) {
        clearInterval(timeLineInterval);
      }
    }, 150);
  }

  function showQuestionCount(index) {
    totalQue.textContent = `Question ${index + 1} of ${questions.length}`;
  }

  function showResult() {
    quizBox.classList.add('hide');
    resultBox.classList.remove('hide');
    resultBox.querySelector('.score_text').textContent = `You scored ${score} out of ${questions.length}`;
  }

