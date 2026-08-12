const translations = {
  en: {
    dir: "ltr",
    htmlLang: "en",
    title: "Frontend Quiz",
    eyebrow: "Junior Frontend",
    language: "Language",
    score: "Score",
    streak: "Streak",
    level: "Level",
    warmUp: "Warm up",
    startTitle: "Test your frontend basics",
    startDesc: "Answer mixed questions about semantic HTML, CSS layout, JavaScript DOM, responsive design, accessibility, and Git basics.",
    startButton: "Start Quiz",
    mode: "HTML CSS JS",
    next: "Next",
    finish: "Finish",
    restart: "Restart",
    questionCount: "Question",
    of: "of",
    completed: "Quiz completed",
    correct: "Correct answer!",
    wrong: "Wrong answer. Check the highlighted correct answer.",
    resultTitle: "Your score is",
    resultStrong: "Excellent",
    resultGood: "Good progress",
    resultNeedsWork: "Keep practicing",
    resultStrongText: "You have a strong start in frontend fundamentals. Try adding your own questions next.",
    resultGoodText: "Nice work. Review the missed questions and repeat the quiz to lock in the concepts.",
    resultNeedsWorkText: "Stay with the basics: HTML structure, CSS layout, DOM events, and responsive behavior.",
    topics: ["HTML", "CSS", "JavaScript", "Responsive", "Git", "Accessibility"]
  },
  ar: {
    dir: "rtl",
    htmlLang: "ar",
    title: "اختبار الفرونت إند",
    eyebrow: "فرونت إند جونيور",
    language: "اللغة",
    score: "النقاط",
    streak: "سلسلة صح",
    level: "المستوى",
    warmUp: "إحماء",
    startTitle: "اختبر أساسيات الفرونت إند",
    startDesc: "جاوب على أسئلة متنوعة عن HTML الدلالي، تنسيقات CSS، JavaScript DOM، التصميم المتجاوب، الوصولية، وأساسيات Git.",
    startButton: "ابدأ الاختبار",
    mode: "HTML CSS JS",
    next: "التالي",
    finish: "إنهاء",
    restart: "إعادة",
    questionCount: "سؤال",
    of: "من",
    completed: "انتهى الاختبار",
    correct: "إجابة صحيحة!",
    wrong: "إجابة غير صحيحة. بص على الإجابة المظللة.",
    resultTitle: "نتيجتك",
    resultStrong: "ممتاز",
    resultGood: "تقدم جيد",
    resultNeedsWork: "محتاج تدريب",
    resultStrongText: "بدايتك قوية في أساسيات الفرونت إند. جرّب تضيف أسئلتك بنفسك بعد كده.",
    resultGoodText: "شغل جميل. راجع الأسئلة الغلط وكرر الاختبار عشان تثبت المعلومات.",
    resultNeedsWorkText: "ركز على الأساسيات: هيكل HTML، layout في CSS، أحداث DOM، والتجاوب مع الشاشات.",
    topics: ["HTML", "CSS", "JavaScript", "Responsive", "Git", "Accessibility"]
  },
  fr: {
    dir: "ltr",
    htmlLang: "fr",
    title: "Quiz Frontend",
    eyebrow: "Junior Frontend",
    language: "Langue",
    score: "Score",
    streak: "Série",
    level: "Niveau",
    warmUp: "Départ",
    startTitle: "Teste tes bases frontend",
    startDesc: "Réponds à des questions sur HTML sémantique, CSS layout, JavaScript DOM, responsive design, accessibilité et Git.",
    startButton: "Commencer",
    mode: "HTML CSS JS",
    next: "Suivant",
    finish: "Terminer",
    restart: "Recommencer",
    questionCount: "Question",
    of: "sur",
    completed: "Quiz terminé",
    correct: "Bonne réponse !",
    wrong: "Mauvaise réponse. Regarde la bonne réponse en surbrillance.",
    resultTitle: "Ton score est",
    resultStrong: "Excellent",
    resultGood: "Bon progrès",
    resultNeedsWork: "Continue",
    resultStrongText: "Tu as une base solide en frontend. Essaie maintenant d'ajouter tes propres questions.",
    resultGoodText: "Bien joué. Revois les erreurs et recommence pour consolider les notions.",
    resultNeedsWorkText: "Travaille les bases : structure HTML, layout CSS, événements DOM et responsive.",
    topics: ["HTML", "CSS", "JavaScript", "Responsive", "Git", "Accessibilité"]
  }
};

const questionsByLang = {
  en: [
    {
      category: "HTML",
      type: "Multiple choice",
      difficulty: "Easy",
      question: "Which tag is best for the main navigation links?",
      answers: ["<nav>", "<main>", "<footer>", "<article>"],
      correct: 0
    },
    {
      category: "HTML",
      type: "True or false",
      difficulty: "Easy",
      question: "The alt attribute helps screen readers understand images.",
      answers: ["True", "False"],
      correct: 0
    },
    {
      category: "CSS",
      type: "Multiple choice",
      difficulty: "Easy",
      question: "Which property creates space inside an element?",
      answers: ["margin", "padding", "gap", "outline"],
      correct: 1
    },
    {
      category: "CSS",
      type: "Code reading",
      difficulty: "Medium",
      question: "What does grid-template-columns: repeat(3, 1fr) create?",
      answers: ["3 equal columns", "3 rows", "1 column repeated 3px", "A hidden grid"],
      correct: 0
    },
    {
      category: "JavaScript",
      type: "DOM",
      difficulty: "Easy",
      question: "Which method listens for a button click?",
      answers: ["addEventListener", "querySelector", "setAttribute", "createElement"],
      correct: 0
    },
    {
      category: "JavaScript",
      type: "Code reading",
      difficulty: "Medium",
      question: "What will Boolean('') return?",
      answers: ["true", "false", "undefined", "null"],
      correct: 1
    },
    {
      category: "Responsive",
      type: "Multiple choice",
      difficulty: "Medium",
      question: "Which HTML tag makes mobile layouts scale correctly?",
      answers: ["<meta name=\"viewport\">", "<meta charset>", "<link>", "<script>"],
      correct: 0
    },
    {
      category: "Accessibility",
      type: "Best practice",
      difficulty: "Medium",
      question: "What should you use for a clickable action that submits a form?",
      answers: ["<div>", "<span>", "<button>", "<section>"],
      correct: 2
    },
    {
      category: "Git",
      type: "Tooling",
      difficulty: "Easy",
      question: "Which command saves staged changes in Git history?",
      answers: ["git push", "git add", "git commit", "git clone"],
      correct: 2
    },
    {
      category: "CSS",
      type: "Debugging",
      difficulty: "Medium",
      question: "Why might text overflow out of a button?",
      answers: ["The button has no src", "The container is too narrow", "HTML is invalid only", "JavaScript is disabled"],
      correct: 1
    },
    {
      category: "JavaScript",
      type: "DOM",
      difficulty: "Medium",
      question: "Which property changes visible text inside an element safely?",
      answers: ["innerHTML", "textContent", "href", "src"],
      correct: 1
    },
    {
      category: "CSS",
      type: "True or false",
      difficulty: "Easy",
      question: "Flexbox can align items vertically and horizontally.",
      answers: ["True", "False"],
      correct: 0
    },
    {
      category: "HTML",
      type: "Best practice",
      difficulty: "Medium",
      question: "Which input type is best for an email field?",
      answers: ["text", "mail", "email", "string"],
      correct: 2
    },
    {
      category: "JavaScript",
      type: "Multiple choice",
      difficulty: "Hard",
      question: "What is event delegation?",
      answers: ["Handling events on a parent for child elements", "Copying CSS events", "Deleting events", "Loading events from an API"],
      correct: 0
    },
    {
      category: "Performance",
      type: "Best practice",
      difficulty: "Hard",
      question: "Which image attribute can improve page loading?",
      answers: ["loading=\"lazy\"", "display=\"fast\"", "speed=\"high\"", "cache=\"true\""],
      correct: 0
    }
  ],
  ar: [
    {
      category: "HTML",
      type: "اختيار من متعدد",
      difficulty: "سهل",
      question: "أي وسم أنسب لروابط التنقل الرئيسية في الموقع؟",
      answers: ["<nav>", "<main>", "<footer>", "<article>"],
      correct: 0
    },
    {
      category: "HTML",
      type: "صح أو غلط",
      difficulty: "سهل",
      question: "خاصية alt تساعد قارئات الشاشة على فهم الصور.",
      answers: ["صح", "غلط"],
      correct: 0
    },
    {
      category: "CSS",
      type: "اختيار من متعدد",
      difficulty: "سهل",
      question: "أي خاصية تعمل مسافة داخل العنصر؟",
      answers: ["margin", "padding", "gap", "outline"],
      correct: 1
    },
    {
      category: "CSS",
      type: "قراءة كود",
      difficulty: "متوسط",
      question: "ماذا ينتج عن grid-template-columns: repeat(3, 1fr)؟",
      answers: ["3 أعمدة متساوية", "3 صفوف", "عمود واحد حجمه 3px", "Grid مخفي"],
      correct: 0
    },
    {
      category: "JavaScript",
      type: "DOM",
      difficulty: "سهل",
      question: "أي method تستخدم لسماع ضغطة على زر؟",
      answers: ["addEventListener", "querySelector", "setAttribute", "createElement"],
      correct: 0
    },
    {
      category: "JavaScript",
      type: "قراءة كود",
      difficulty: "متوسط",
      question: "ما نتيجة Boolean('')؟",
      answers: ["true", "false", "undefined", "null"],
      correct: 1
    },
    {
      category: "Responsive",
      type: "اختيار من متعدد",
      difficulty: "متوسط",
      question: "أي وسم يساعد layout الموبايل يظهر بالمقاس الصحيح؟",
      answers: ["<meta name=\"viewport\">", "<meta charset>", "<link>", "<script>"],
      correct: 0
    },
    {
      category: "Accessibility",
      type: "أفضل ممارسة",
      difficulty: "متوسط",
      question: "لو عندك action يرسل form، تستخدم إيه؟",
      answers: ["<div>", "<span>", "<button>", "<section>"],
      correct: 2
    },
    {
      category: "Git",
      type: "أدوات",
      difficulty: "سهل",
      question: "أي أمر يحفظ التغييرات staged في تاريخ Git؟",
      answers: ["git push", "git add", "git commit", "git clone"],
      correct: 2
    },
    {
      category: "CSS",
      type: "Debugging",
      difficulty: "متوسط",
      question: "ليه النص ممكن يخرج برا الزر؟",
      answers: ["الزر ليس له src", "المساحة ضيقة جدًا", "HTML فقط غلط", "JavaScript متوقف"],
      correct: 1
    },
    {
      category: "JavaScript",
      type: "DOM",
      difficulty: "متوسط",
      question: "أي property تغيّر النص الظاهر داخل العنصر بشكل آمن؟",
      answers: ["innerHTML", "textContent", "href", "src"],
      correct: 1
    },
    {
      category: "CSS",
      type: "صح أو غلط",
      difficulty: "سهل",
      question: "Flexbox يقدر يوسّط العناصر أفقيًا ورأسيًا.",
      answers: ["صح", "غلط"],
      correct: 0
    },
    {
      category: "HTML",
      type: "أفضل ممارسة",
      difficulty: "متوسط",
      question: "أي input type أنسب لحقل البريد الإلكتروني؟",
      answers: ["text", "mail", "email", "string"],
      correct: 2
    },
    {
      category: "JavaScript",
      type: "اختيار من متعدد",
      difficulty: "صعب",
      question: "ما معنى event delegation؟",
      answers: ["التعامل مع أحداث العناصر الأبناء من خلال parent", "نسخ أحداث CSS", "حذف الأحداث", "تحميل أحداث من API"],
      correct: 0
    },
    {
      category: "Performance",
      type: "أفضل ممارسة",
      difficulty: "صعب",
      question: "أي attribute للصور يساعد في تحسين تحميل الصفحة؟",
      answers: ["loading=\"lazy\"", "display=\"fast\"", "speed=\"high\"", "cache=\"true\""],
      correct: 0
    }
  ],
  fr: [
    {
      category: "HTML",
      type: "Choix multiple",
      difficulty: "Facile",
      question: "Quelle balise convient le mieux aux liens de navigation principaux ?",
      answers: ["<nav>", "<main>", "<footer>", "<article>"],
      correct: 0
    },
    {
      category: "HTML",
      type: "Vrai ou faux",
      difficulty: "Facile",
      question: "L'attribut alt aide les lecteurs d'écran à comprendre les images.",
      answers: ["Vrai", "Faux"],
      correct: 0
    },
    {
      category: "CSS",
      type: "Choix multiple",
      difficulty: "Facile",
      question: "Quelle propriété crée de l'espace à l'intérieur d'un élément ?",
      answers: ["margin", "padding", "gap", "outline"],
      correct: 1
    },
    {
      category: "CSS",
      type: "Lecture de code",
      difficulty: "Moyen",
      question: "Que crée grid-template-columns: repeat(3, 1fr) ?",
      answers: ["3 colonnes égales", "3 lignes", "1 colonne de 3px", "Une grille cachée"],
      correct: 0
    },
    {
      category: "JavaScript",
      type: "DOM",
      difficulty: "Facile",
      question: "Quelle méthode écoute le clic sur un bouton ?",
      answers: ["addEventListener", "querySelector", "setAttribute", "createElement"],
      correct: 0
    },
    {
      category: "JavaScript",
      type: "Lecture de code",
      difficulty: "Moyen",
      question: "Que retourne Boolean('') ?",
      answers: ["true", "false", "undefined", "null"],
      correct: 1
    },
    {
      category: "Responsive",
      type: "Choix multiple",
      difficulty: "Moyen",
      question: "Quelle balise aide les layouts mobiles à avoir la bonne échelle ?",
      answers: ["<meta name=\"viewport\">", "<meta charset>", "<link>", "<script>"],
      correct: 0
    },
    {
      category: "Accessibilité",
      type: "Bonne pratique",
      difficulty: "Moyen",
      question: "Pour une action qui soumet un formulaire, quel élément utiliser ?",
      answers: ["<div>", "<span>", "<button>", "<section>"],
      correct: 2
    },
    {
      category: "Git",
      type: "Outils",
      difficulty: "Facile",
      question: "Quelle commande enregistre les changements staged dans l'historique Git ?",
      answers: ["git push", "git add", "git commit", "git clone"],
      correct: 2
    },
    {
      category: "CSS",
      type: "Debug",
      difficulty: "Moyen",
      question: "Pourquoi un texte peut-il dépasser d'un bouton ?",
      answers: ["Le bouton n'a pas de src", "Le conteneur est trop étroit", "Le HTML seul est invalide", "JavaScript est désactivé"],
      correct: 1
    },
    {
      category: "JavaScript",
      type: "DOM",
      difficulty: "Moyen",
      question: "Quelle propriété change le texte visible d'un élément de façon sûre ?",
      answers: ["innerHTML", "textContent", "href", "src"],
      correct: 1
    },
    {
      category: "CSS",
      type: "Vrai ou faux",
      difficulty: "Facile",
      question: "Flexbox peut aligner des éléments verticalement et horizontalement.",
      answers: ["Vrai", "Faux"],
      correct: 0
    },
    {
      category: "HTML",
      type: "Bonne pratique",
      difficulty: "Moyen",
      question: "Quel type d'input convient le mieux à un champ email ?",
      answers: ["text", "mail", "email", "string"],
      correct: 2
    },
    {
      category: "JavaScript",
      type: "Choix multiple",
      difficulty: "Difficile",
      question: "Qu'est-ce que l'event delegation ?",
      answers: ["Gérer les événements sur un parent pour ses enfants", "Copier des événements CSS", "Supprimer les événements", "Charger des événements depuis une API"],
      correct: 0
    },
    {
      category: "Performance",
      type: "Bonne pratique",
      difficulty: "Difficile",
      question: "Quel attribut d'image peut améliorer le chargement de la page ?",
      answers: ["loading=\"lazy\"", "display=\"fast\"", "speed=\"high\"", "cache=\"true\""],
      correct: 0
    }
  ]
};

const elements = {
  appTitle: document.getElementById("app-title"),
  eyebrow: document.getElementById("eyebrow"),
  languageLabel: document.getElementById("language-label"),
  languageSelect: document.getElementById("language-select"),
  scoreLabel: document.getElementById("score-label"),
  score: document.getElementById("score"),
  streakLabel: document.getElementById("streak-label"),
  streak: document.getElementById("streak"),
  levelLabel: document.getElementById("level-label"),
  level: document.getElementById("level"),
  modePill: document.getElementById("mode-pill"),
  startTitle: document.getElementById("start-title"),
  startDesc: document.getElementById("start-desc"),
  startBtn: document.getElementById("start-btn"),
  startView: document.getElementById("start-view"),
  quizView: document.getElementById("quiz-view"),
  topicGrid: document.getElementById("topic-grid"),
  questionCount: document.getElementById("question-count"),
  category: document.getElementById("category"),
  progressBar: document.getElementById("progress-bar"),
  questionType: document.getElementById("question-type"),
  questionDifficulty: document.getElementById("question-difficulty"),
  questionText: document.getElementById("question-text"),
  answers: document.getElementById("answers"),
  feedback: document.getElementById("feedback"),
  nextBtn: document.getElementById("next-btn"),
  restartBtn: document.getElementById("restart-btn"),
  questionCard: document.querySelector(".question-card")
};

let language = "en";
let currentQuestion = 0;
let score = 0;
let streak = 0;
let answered = false;
let started = false;

function t() {
  return translations[language];
}

function currentQuestions() {
  return questionsByLang[language];
}

function applyLanguage() {
  const copy = t();

  document.documentElement.lang = copy.htmlLang;
  document.documentElement.dir = copy.dir;
  document.title = copy.title;
  elements.appTitle.textContent = copy.title;
  elements.eyebrow.textContent = copy.eyebrow;
  elements.languageLabel.textContent = copy.language;
  elements.scoreLabel.textContent = copy.score;
  elements.streakLabel.textContent = copy.streak;
  elements.levelLabel.textContent = copy.level;
  elements.modePill.textContent = copy.mode;
  elements.startTitle.textContent = copy.startTitle;
  elements.startDesc.textContent = copy.startDesc;
  elements.startBtn.textContent = copy.startButton;
  elements.restartBtn.textContent = copy.restart;
  elements.level.textContent = copy.warmUp;
  elements.topicGrid.innerHTML = copy.topics.map((topic) => `<span>${topic}</span>`).join("");

  if (started) {
    resetQuiz(false);
    showQuestion();
  }
}

function startQuiz() {
  started = true;
  elements.startView.classList.add("hidden");
  elements.quizView.classList.remove("hidden");
  resetQuiz(false);
  showQuestion();
}

function resetQuiz(showStart = true) {
  currentQuestion = 0;
  score = 0;
  streak = 0;
  answered = false;
  updateStats();

  if (showStart) {
    started = false;
    elements.quizView.classList.add("hidden");
    elements.startView.classList.remove("hidden");
  }
}

function updateStats() {
  elements.score.textContent = score;
  elements.streak.textContent = streak;
  elements.level.textContent = getLevelText();
}

function getLevelText() {
  const copy = t();

  if (score >= 11) return copy.resultStrong;
  if (score >= 6) return copy.resultGood;
  return copy.warmUp;
}

function showQuestion() {
  const questions = currentQuestions();
  const item = questions[currentQuestion];
  const copy = t();

  answered = false;
  elements.questionText.textContent = item.question;
  elements.category.textContent = item.category;
  elements.questionType.textContent = item.type;
  elements.questionDifficulty.textContent = item.difficulty;
  elements.questionCount.textContent = `${copy.questionCount} ${currentQuestion + 1} ${copy.of} ${questions.length}`;
  elements.progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  elements.feedback.textContent = "";
  elements.feedback.className = "feedback";
  elements.nextBtn.disabled = true;
  elements.nextBtn.textContent = currentQuestion === questions.length - 1 ? copy.finish : copy.next;
  elements.answers.innerHTML = "";
  elements.questionCard.classList.remove("result-view");

  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.type = "button";
    button.textContent = answer;
    button.addEventListener("click", () => chooseAnswer(index));
    elements.answers.appendChild(button);
  });
}

function chooseAnswer(selectedIndex) {
  if (answered) return;

  const item = currentQuestions()[currentQuestion];
  const buttons = document.querySelectorAll(".answer-btn");
  const copy = t();

  answered = true;
  elements.nextBtn.disabled = false;

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === item.correct) {
      button.classList.add("correct");
    }

    if (index === selectedIndex && selectedIndex !== item.correct) {
      button.classList.add("wrong");
    }
  });

  if (selectedIndex === item.correct) {
    score++;
    streak++;
    elements.feedback.textContent = copy.correct;
    elements.feedback.classList.add("good");
  } else {
    streak = 0;
    elements.feedback.textContent = copy.wrong;
    elements.feedback.classList.add("bad");
  }

  updateStats();
}

function showResult() {
  const questions = currentQuestions();
  const copy = t();
  const percent = Math.round((score / questions.length) * 100);
  const result = getResultCopy(percent);

  elements.questionCount.textContent = copy.completed;
  elements.category.textContent = `${percent}%`;
  elements.progressBar.style.width = "100%";
  elements.questionCard.classList.add("result-view");
  elements.questionType.textContent = result.title;
  elements.questionDifficulty.textContent = `${score}/${questions.length}`;
  elements.questionText.textContent = `${copy.resultTitle} ${score} / ${questions.length}`;
  elements.answers.innerHTML = "";
  elements.feedback.textContent = "";
  elements.feedback.className = "feedback";
  elements.nextBtn.disabled = true;

  const badge = document.createElement("div");
  badge.className = "result-badge";
  badge.textContent = `${percent}%`;

  const resultMessage = document.createElement("p");
  resultMessage.textContent = result.message;

  elements.answers.append(badge, resultMessage);
}

function getResultCopy(percent) {
  const copy = t();

  if (percent >= 80) {
    return {
      title: copy.resultStrong,
      message: copy.resultStrongText
    };
  }

  if (percent >= 50) {
    return {
      title: copy.resultGood,
      message: copy.resultGoodText
    };
  }

  return {
    title: copy.resultNeedsWork,
    message: copy.resultNeedsWorkText
  };
}

function goNext() {
  const questions = currentQuestions();

  if (currentQuestion < questions.length - 1) {
    elements.questionCard.classList.add("is-changing");

    setTimeout(() => {
      currentQuestion++;
      elements.questionCard.classList.remove("is-changing");
      showQuestion();
    }, 180);

    return;
  }

  showResult();
}

elements.startBtn.addEventListener("click", startQuiz);
elements.nextBtn.addEventListener("click", goNext);
elements.restartBtn.addEventListener("click", () => {
  resetQuiz(true);
  applyLanguage();
});
elements.languageSelect.addEventListener("change", (event) => {
  language = event.target.value;
  applyLanguage();
});

applyLanguage();
