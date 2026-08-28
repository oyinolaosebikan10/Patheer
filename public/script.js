const resolveApiBase = () => {
  const configuredBase = window.__API_BASE__ || "";
  if (configuredBase) return configuredBase.replace(/\/$/, "");

  // The page is served by the same Express app in development, so the safest URL is the current origin.
  return window.location.origin || "http://localhost:3000";
};

const API_BASE = resolveApiBase();

const inputBox = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");
const chatForm = document.getElementById("chat-form");

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function displayMessage(message, fromUser = false) {
  const msgDiv = document.createElement("div");
  msgDiv.className = fromUser ? "user-message" : "bot-message";
  msgDiv.innerHTML = message;
  chatBox.appendChild(msgDiv);
  msgDiv.scrollIntoView({ behavior: "smooth", block: "end" });
  return msgDiv;
}

function showTyping(duration = 600) {
  const typingDiv = document.createElement("div");
  typingDiv.className = "bot-message typing";
  typingDiv.innerHTML = "<div class=\"typing-dot\"></div><div class=\"typing-dot\"></div><div class=\"typing-dot\"></div>";
  chatBox.appendChild(typingDiv);
  typingDiv.scrollIntoView({ behavior: "smooth", block: "end" });

  return new Promise((resolve) => {
    setTimeout(() => {
      typingDiv.remove();
      resolve();
    }, duration);
  });
}

function normalized(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

/* ===========================================================
   TYPO TOLERANCE
   Small, fast edit-distance check so minor typos ("ypu" for
   "you", "wat" for "what") still match — without being so loose
   that unrelated short words start colliding with each other.
=========================================================== */

function levenshteinDistance(a, b) {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const d = Array.from({ length: rows }, (_, i) => [i, ...Array(cols - 1).fill(0)]);
  for (let j = 0; j < cols; j++) d[0][j] = j;

  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
    }
  }
  return d[rows - 1][cols - 1];
}

function wordsFuzzyMatch(a, b) {
  if (a === b) return true;
  if (a[0] !== b[0]) return false; // typos essentially never change the first letter
  const maxLen = Math.max(a.length, b.length);
  if (maxLen <= 2) return false; // too short to safely fuzz — avoids false positives
  const threshold = maxLen <= 5 ? 1 : 2;
  return levenshteinDistance(a, b) <= threshold;
}

function fuzzyIncludes(wordSet, word) {
  if (wordSet.has(word)) return true;
  for (const w of wordSet) {
    if (wordsFuzzyMatch(w, word)) return true;
  }
  return false;
}

function findCourseName(query) {
  const target = normalized(query);
  return Object.keys(careerData).find((course) => normalized(course) === target) || null;
}

const STOPWORDS = new Set(["and", "or", "of", "in", "for", "the", "a", "an", "to", "with", "ll", "b"]);

function significantWords(text) {
  return normalized(text).split(" ").filter((w) => w.length > 2 && !STOPWORDS.has(w));
}

// Matches on partial/keyword mentions too, e.g. "medicine" -> "Medicine and Surgery",
// not just an exact full-name substring match. Tolerates minor typos via fuzzy matching.
function findMentionedCourse(query) {
  const targetWords = new Set(significantWords(query));
  if (!targetWords.size) return null;

  let best = null;
  let bestScore = 0;

  for (const course of Object.keys(careerData)) {
    const courseWords = significantWords(course);
    if (!courseWords.length) continue;
    const matched = courseWords.filter((w) => fuzzyIncludes(targetWords, w)).length;
    const score = matched / courseWords.length;
    if (score >= 0.5 && score > bestScore) {
      bestScore = score;
      best = course;
    }
  }

  return best;
}

function getRelatedCourses(query) {
  const input = normalized(query);
  if (!input) return [];

  return Object.keys(careerData).filter((course) => {
    const record = careerData[course];
    const searchable = [
      course,
      record.description,
      ...record.jobs.flatMap((job) => [job.title, ...(job.tasks || []), ...(job.requirements || []), ...(job.skills || [])])
    ].join(" ").toLowerCase();

    return searchable.includes(input);
  });
}

/* ===========================================================
   LOCAL RESPONSE ENGINE
   Answers specific questions directly from careerData —
   no AI call involved. AI is only used as a last resort
   (see getAiGuidance / handleInput below).
=========================================================== */

// Finds a specific JOB mentioned in the query (not just a course name)
// Word-overlap matching (same approach as findMentionedCourse) so typos in
// job titles are tolerated too, e.g. "sofware enginer salary".
function findMentionedJob(query) {
  const targetWords = new Set(significantWords(query));
  if (!targetWords.size) return null;

  let best = null;
  let bestScore = 0;

  for (const [courseName, course] of Object.entries(careerData)) {
    for (const job of course.jobs) {
      const jobWords = significantWords(job.title);
      if (!jobWords.length) continue;
      const matched = jobWords.filter((w) => fuzzyIncludes(targetWords, w)).length;
      const score = matched / jobWords.length;
      if (score >= 0.6 && score > bestScore) {
        bestScore = score;
        best = { courseName, job };
      }
    }
  }

  return best;
}

const INTENT_KEYWORDS = {
  salary: ["salary", "pay", "earn", "make", "income", "much does", "how much"],
  skills: ["skills", "need to know", "learn", "requirements", "qualif"],
  tasks: ["day to day", "what do they do", "daily", "responsibilities", "involve", "what does a"],
  disadvantages: ["hard", "difficult", "downside", "challenge", "stressful", "worst part", "cons"],
  advantages: ["good", "benefit", "why should", "worth it", "best part", "pros", "advantage"],
  steps: ["how do i start", "get into", "become a", "entry", "steps", "how to become"],
  growth: ["grow", "next level", "promotion", "future", "progress", "career path"],
  realityCheck: ["real talk", "honestly", "reality", "truth", "really like"],
  remoteWork: ["remote", "work from home", "wfh"],
  futureDemand: ["demand", "still relevant", "dying", "future proof", "outlook"]
};

// Fuzzy word-level match instead of exact substring, so typos like
// "salery" or "chalenge" still detect the right intent.
function detectIntent(query) {
  const targetWords = new Set(normalized(query).split(" ").filter(Boolean));
  if (!targetWords.size) return null;

  for (const [intent, keywords] of Object.entries(INTENT_KEYWORDS)) {
    for (const kw of keywords) {
      const kwWords = normalized(kw).split(" ").filter(Boolean);
      if (kwWords.every((w) => fuzzyIncludes(targetWords, w))) return intent;
    }
  }
  return null;
}

function formatSalary(salary) {
  if (!salary) return "not available yet — we don't have verified salary data for this one.";
  if (typeof salary === "object") {
    return `${salary.entry || "an entry-level range that's still being verified"} starting out, rising to ${salary.mid || "a stronger mid-level range"} with experience, and ${salary.senior || "a senior-level range"} once you're established`;
  }
  return salary;
}

function listOrFallback(items, fallbackText) {
  return items && items.length ? items.join(", ") : fallbackText;
}

const TEMPLATES = {
  salary: (job) => `As a ${job.title}, you're typically looking at ${formatSalary(job.salary)}.`,

  skills: (job) => `To work as a ${job.title}, it helps to build up: ${listOrFallback(job.skills || job.requirements, "a mix of relevant technical and soft skills we're still cataloguing")}.`,

  tasks: (job) => `Day to day, a ${job.title} typically handles things like: ${listOrFallback(job.tasks, "a range of role-specific responsibilities")}.`,

  disadvantages: (job) => {
    const cons = listOrFallback(job.disadvantages, "nothing major flagged yet, though every career has its trade-offs");
    const reality = job.realityCheck ? ` Here's the honest part: ${job.realityCheck}` : "";
    return `Being upfront with you — ${job.title} isn't without its challenges: ${cons}.${reality}`;
  },

  advantages: (job) => `Here's what makes ${job.title} worth considering: ${listOrFallback(job.advantages, "we're still building out this section")}.`,

  steps: (job) => `Getting into ${job.title} usually looks like this: ${listOrFallback(job.steps, "a path we're still researching")}.`,

  growth: (job) => `In terms of growth, the typical path looks like: ${job.growth || "still being researched — worth checking with a professional in the field"}.`,

  realityCheck: (job) => job.realityCheck || `We don't have a reality-check note for ${job.title} yet — worth researching further before committing.`,

  remoteWork: (job) => `When it comes to remote work, ${job.title} sits at: ${job.remoteWork || "an unconfirmed level — this varies a lot by employer"}.`,

  futureDemand: (job) => `Looking ahead, ${job.title} has: ${job.futureDemand || "a future outlook we haven't verified yet"}.`
};

// Attempts to answer purely from stored data. Returns null if it can't confidently do so.
function generateLocalAnswer(query) {
  const jobMatch = findMentionedJob(query);
  const intent = detectIntent(query);

  if (jobMatch && intent && TEMPLATES[intent]) {
    return TEMPLATES[intent](jobMatch.job);
  }

  return null;
}

/* ===========================================================
   RENDERING (cards, course overviews, career details)
=========================================================== */

function createTextElement(tag, text, className = "") {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}

function createCareerCard(courseName, job, index) {
  const card = document.createElement("article");
  card.className = "career-card";

  const title = createTextElement("h4", job.title);
  const fit = createTextElement(
    "p",
    `A strong fit if you enjoy ${((job.skills && job.skills.length ? job.skills : job.requirements) || ["this field"]).slice(0, 2).join(" and ").toLowerCase()}.`,
    "career-fit"
  );
  const meta = createTextElement("p", typeof job.salary === "object" ? (job.salary.entry ? `From ${job.salary.entry}` : "Salary information pending") : (job.salary || "Salary information pending"), "career-meta");
  const button = createTextElement("button", "Explore this path →", "career-card-button");
  button.type = "button";
  button.addEventListener("click", () => displayCareerDetail(courseName, job, index));

  card.append(title, fit, meta, button);
  return card;
}

function displayCourse(courseName) {
  const course = careerData[courseName];
  if (!course) return;

  showTyping().then(() => {
    const wrapper = document.createElement("section");
    wrapper.className = "course-overview";

    const eyebrow = createTextElement("p", "COURSE OVERVIEW", "course-eyebrow");
    const heading = createTextElement("h3", courseName);
    const description = createTextElement("p", course.description, "course-description");
    const pathLabel = createTextElement("p", `${course.jobs.length} career path${course.jobs.length === 1 ? "" : "s"} to explore`, "course-path-label");
    const grid = document.createElement("div");
    grid.className = "career-grid";

    course.jobs.forEach((job, index) => grid.appendChild(createCareerCard(courseName, job, index)));
    wrapper.append(eyebrow, heading, description, pathLabel, grid);
    chatBox.appendChild(wrapper);
    wrapper.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function detailBlock(label, items) {
  const block = document.createElement("section");
  block.className = "detail-block";
  block.appendChild(createTextElement("h5", label));
  const list = document.createElement("ul");
  (Array.isArray(items) ? items : [items]).filter(Boolean).forEach((item) => list.appendChild(createTextElement("li", item)));
  block.appendChild(list);
  return block;
}

function formatSalaryLine(salary) {
  if (!salary) return "Not available";
  if (typeof salary === "object") {
    return `Entry ${salary.entry || "N/A"} · Mid ${salary.mid || "N/A"} · Senior ${salary.senior || "N/A"}`;
  }
  return salary;
}

function displayCareerDetail(courseName, job) {
  const detail = document.createElement("article");
  detail.className = "career-detail";
  detail.append(
    createTextElement("p", `${courseName.toUpperCase()} · CAREER PATH`, "course-eyebrow"),
    createTextElement("h3", job.title),
    createTextElement("p", job.growth || "Career growth information is being expanded.", "detail-growth")
  );

  if (job.realityCheck) {
    detail.appendChild(createTextElement("p", `Reality check: ${job.realityCheck}`, "detail-growth"));
  }

  const detailGrid = document.createElement("div");
  detailGrid.className = "detail-grid";
  detailGrid.append(
    detailBlock("What you'll do", job.tasks || []),
    detailBlock("Skills to build", job.skills || job.requirements || []),
    detailBlock("Advantages", job.advantages || []),
    detailBlock("Challenges", job.disadvantages || []),
    detailBlock("Entry route", job.steps || [])
  );
  detail.appendChild(detailGrid);

  const footer = document.createElement("div");
  footer.className = "detail-footer";
  footer.append(
    createTextElement("p", `Salary outlook: ${formatSalaryLine(job.salary)}`),
    createTextElement("p", `Where to look: ${(job.companies || []).join(", ") || "Not available"}`)
  );
  if (job.remoteWork) footer.appendChild(createTextElement("p", `Remote work potential: ${job.remoteWork}`));
  if (job.futureDemand) footer.appendChild(createTextElement("p", `Future demand: ${job.futureDemand}`));
  if (!job.verified) footer.appendChild(createTextElement("p", "Note: some details here are still being verified against official sources."));
  detail.appendChild(footer);

  const actionsRow = document.createElement("div");
  actionsRow.className = "detail-actions";

  const saveButton = createTextElement("button", "", "save-button");
  saveButton.type = "button";
  const setSaveButtonState = () => {
    const saved = isPathSaved(courseName, job.title);
    saveButton.textContent = saved ? "★ Saved" : "☆ Save this path";
    saveButton.classList.toggle("is-saved", saved);
  };
  setSaveButtonState();
  saveButton.addEventListener("click", () => {
    toggleSavedPath(courseName, job.title);
    setSaveButtonState();
  });

  const copyButton = createTextElement("button", "Copy career roadmap", "copy-button");
  copyButton.type = "button";
  copyButton.addEventListener("click", async () => {
    const copyText = `${job.title}\n\nTasks: ${(job.tasks || []).join("; ")}\nSkills: ${(job.skills || job.requirements || []).join("; ")}\nAdvantages: ${(job.advantages || []).join("; ")}\nChallenges: ${(job.disadvantages || []).join("; ")}\nEntry route: ${(job.steps || []).join("; ")}\nSalary: ${formatSalaryLine(job.salary)}`;
    await navigator.clipboard.writeText(copyText);
    copyButton.textContent = "Copied";
    setTimeout(() => { copyButton.textContent = "Copy career roadmap"; }, 1600);
  });

  actionsRow.append(saveButton, copyButton);
  detail.appendChild(actionsRow);

  chatBox.appendChild(detail);
  detail.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showSuggestions(courses) {
  const container = document.createElement("div");
  container.className = "suggestion-list";
  courses.forEach((course) => {
    const button = createTextElement("button", course, "suggestion-button");
    button.type = "button";
    button.addEventListener("click", () => {
      displayMessage(escapeHtml(course), true);
      displayCourse(course);
    });
    container.appendChild(button);
  });
  chatBox.appendChild(container);
  container.scrollIntoView({ behavior: "smooth", block: "end" });
}

/* ===========================================================
   GENERIC GUIDANCE (handles open-ended "help me choose a path"
   style questions locally — no AI needed, since these can't be
   matched to one specific course anyway)
=========================================================== */

const GENERIC_GUIDANCE_PATTERNS = [
  "what career path", "what career should", "which career", "help me choose",
  "not sure what career", "what should i study", "what course should i",
  "career path should i explore", "don't know what career", "dont know what career",
  "i don't know what to study", "what career is right for me", "help me pick"
];

function isGenericGuidanceQuery(query) {
  const target = normalized(query);
  return GENERIC_GUIDANCE_PATTERNS.some((pattern) => target.includes(normalized(pattern)));
}

function pickSampleCourses(count = 5) {
  const all = Object.keys(careerData);
  const shuffled = [...all].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function renderQuizStartButton() {
  const container = document.createElement("div");
  container.className = "suggestion-list";
  const button = createTextElement("button", "Take the 3-question quiz →", "suggestion-button");
  button.type = "button";
  button.addEventListener("click", () => {
    displayMessage("Take the 3-question quiz", true);
    startQuiz();
  });
  container.appendChild(button);
  chatBox.appendChild(container);
  container.scrollIntoView({ behavior: "smooth", block: "end" });
}

function handleGenericGuidance() {
  displayMessage(
    "I'd love to help you find a good fit — but \"the right career\" really depends on you, so let's narrow it down. " +
    "Take a quick quiz and I'll suggest a few directions based on your answers, or just tell me a subject you enjoyed, a skill you're good at, or a career you're curious about."
  );
  renderQuizStartButton();
  displayMessage("Or here are a few different directions to explore right now:");
  showSuggestions(pickSampleCourses());
}

/* ===========================================================
   CAREER QUIZ
   A short, honest starting point — not a full psychometric
   assessment, just three questions mapped against real courses
   in the database to narrow down where to start looking.
=========================================================== */

const QUIZ_TRIGGER_PATTERNS = ["take the quiz", "start the quiz", "career quiz", "do the quiz", "take quiz"];

function isQuizTriggerQuery(query) {
  const target = normalized(query);
  return QUIZ_TRIGGER_PATTERNS.some((pattern) => target === normalized(pattern));
}

const QUIZ_QUESTIONS = [
  {
    question: "What kind of activities do you enjoy most?",
    key: "interest",
    options: [
      { label: "Solving technical or logical problems", value: "tech" },
      { label: "Helping or caring for people", value: "care" },
      { label: "Working with numbers, money, or business", value: "business" },
      { label: "Building or fixing things with your hands", value: "trade" },
      { label: "Creating art, music, writing, or content", value: "creative" },
      { label: "Order, discipline, and serving the public", value: "publicService" }
    ]
  },
  {
    question: "Would you rather learn through a university degree, or hands-on/vocational training?",
    key: "educationPath",
    options: [
      { label: "University degree", value: "academic" },
      { label: "Vocational / trade training", value: "trade" },
      { label: "I'm open to either", value: "either" }
    ]
  },
  {
    question: "What matters most to you in a career?",
    key: "priority",
    options: [
      { label: "High income potential", value: "income" },
      { label: "Job security and stability", value: "security" },
      { label: "Creative freedom", value: "creative" },
      { label: "Helping people directly", value: "impact" },
      { label: "Being my own boss someday", value: "entrepreneurship" }
    ]
  }
];

// Curated starting points per interest area — not exhaustive, just a
// reasonable spread across your existing database to kick off exploration.
const QUIZ_INTEREST_COURSES = {
  tech: ["Computer Science", "Electrical/Electronics Engineering", "Computer Engineering", "Artificial Intelligence", "Phone/Computer Repair", "Telecommunication Science", "Mechanical Engineering", "UI/UX Design"],
  care: ["Nursing", "Medicine and Surgery", "Psychology", "Social Work", "Pharmacy", "B.HLIS Community Health Science", "Veterinary Medicine"],
  business: ["Accounting", "Banking & Finance", "Business Administration", "Economics", "Entrepreneurship", "Marketing", "Insurance", "Digital Marketing", "Social Media Management", "Virtual Assistant"],
  trade: ["Electrical Installation & Maintenance Works", "Welding & Fabrication Engineering", "Automobile Technology (Mechatronics)", "Plumbing", "Carpentry", "Fashion Design & Garment Making", "Catering & Hotel Management"],
  creative: ["Fine & Applied Arts", "Theatre Arts", "Music", "Photography", "Mass Communication", "Interior Decoration", "English Language", "Video Editing"],
  publicService: ["Nigeria Police Force", "Nigerian Armed Forces (Army/Navy/Air Force)", "Nigeria Customs Service", "Nigeria Immigration Service", "Nigeria Security and Civil Defence Corps (NSCDC)", "LL.B (Law)", "Public Administration", "Political Science"]
};

let quizState = null;

function renderQuizOptions(options, onSelect) {
  const container = document.createElement("div");
  container.className = "suggestion-list";
  options.forEach((opt) => {
    const button = createTextElement("button", opt.label, "suggestion-button");
    button.type = "button";
    button.addEventListener("click", () => {
      if (button.disabled) return;
      container.querySelectorAll("button").forEach((b) => { b.disabled = true; });
      displayMessage(escapeHtml(opt.label), true);
      onSelect(opt.value);
    });
    container.appendChild(button);
  });
  chatBox.appendChild(container);
  container.scrollIntoView({ behavior: "smooth", block: "end" });
}

function startQuiz() {
  quizState = { step: 0, answers: {} };
  askQuizQuestion();
}

async function askQuizQuestion() {
  const step = QUIZ_QUESTIONS[quizState.step];
  await showTyping(400);
  displayMessage(`Question ${quizState.step + 1} of ${QUIZ_QUESTIONS.length}: ${escapeHtml(step.question)}`);
  renderQuizOptions(step.options, (value) => handleQuizAnswer(step.key, value));
}

function handleQuizAnswer(key, value) {
  quizState.answers[key] = value;
  quizState.step += 1;
  if (quizState.step < QUIZ_QUESTIONS.length) {
    askQuizQuestion();
  } else {
    finishQuiz();
  }
}

function getQuizRecommendations(answers) {
  const interestList = (QUIZ_INTEREST_COURSES[answers.interest] || []).filter((name) => careerData[name]);

  let filtered = interestList;
  if (answers.educationPath === "academic") {
    filtered = interestList.filter((name) => getCourseCategory(name) === "Academic");
  } else if (answers.educationPath === "trade") {
    filtered = interestList.filter((name) => getCourseCategory(name) !== "Academic");
  }

  // If the education-path filter leaves nothing (e.g. "care" + "trade" — most
  // healthcare paths are academic), fall back to the unfiltered interest list
  // rather than showing nothing.
  if (!filtered.length) filtered = interestList;

  return filtered.slice(0, 5);
}

async function finishQuiz() {
  const recommendations = getQuizRecommendations(quizState.answers);
  await showTyping(500);

  if (!recommendations.length) {
    displayMessage("I couldn't find a close match from those answers, but here are a few courses worth exploring anyway:");
    showSuggestions(pickSampleCourses());
  } else {
    displayMessage("Based on what you shared, here's where I'd start looking — tap one to see the career paths inside it:");
    showSuggestions(recommendations);
  }

  quizState = null;
}

/* ===========================================================
   AI FALLBACK (true last resort — only when local data can't answer)
=========================================================== */

function showLocalAiFallback() {
  displayMessage(
    "I don't have a ready answer for that specific question yet, but I can still help — try naming a course or career you're curious about, and here are a few to get you started:"
  );
  showSuggestions(pickSampleCourses());
}

async function getAiGuidance(question, courseName = "") {
  await showTyping(750);
  try {
    const response = await fetch(`${API_BASE}/api/career-advice`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, courseName })
    });

    let result = null;
    try {
      result = await response.json();
    } catch (parseError) {
      result = null;
    }

    if (!response.ok) {
      // 400 = something the user can actually fix (e.g. question too long) — show it plainly.
      if (response.status === 400 && result?.error) {
        displayMessage(escapeHtml(result.error));
        return;
      }
      // Anything else (missing/invalid key, rate limits, network issues, server down, etc.)
      // falls back to local guidance instead of leaking a raw provider/server error.
      showLocalAiFallback();
      return;
    }

    displayMessage(escapeHtml(result.answer).replace(/\n/g, "<br>"));
  } catch (error) {
    // Network failure, server not reachable, etc.
    showLocalAiFallback();
  }
}

/* ===========================================================
   SMALL TALK
   Handles greetings, "how are you", thanks, and farewells
   locally — no AI needed. Uses normalized() so punctuation and
   capitalization don't matter, and exact whole-message matching
   so it never misfires on real career questions.
=========================================================== */

const SMALL_TALK = [
  {
    patterns: ["hi", "hello", "hey", "heyy", "heyyy", "yo", "hiya", "howdy", "greetings", "good morning", "good afternoon", "good evening", "good day", "morning", "afternoon", "evening"],
    reply: "Hey! I'm Patheer, your career advisor. Tell me a course, career, or interest, and I'll help you explore your options."
  },
  {
    patterns: ["how are you", "how are you doing", "how re you", "hows it going", "how's it going", "whats up", "what's up", "how far", "how you doing", "how you dey", "how you doing today"],
    reply: "I'm good — thanks for asking. Tell me a course, career, or interest, and I'll help you explore the best path."
  },
  {
    patterns: ["thank you", "thanks", "thank u", "thanks a lot", "appreciate it", "much appreciated", "thanks so much"],
    reply: "You're welcome! Let me know if there's another course or career you'd like to explore."
  },
  {
    patterns: ["bye", "goodbye", "see you", "see ya", "gtg", "got to go", "talk later", "take care"],
    reply: "Take care! Come back anytime you want to explore more career paths."
  },
  {
    patterns: ["who are you", "what are you", "who is patheer", "what is patheer", "whats patheer", "what's patheer", "tell me about patheer", "who made you", "who created you", "who built you", "what's your name", "whats your name", "are you an ai", "are you ai", "are you a bot", "are you a robot", "are you human", "what is this app", "what is this", "what is this website"],
    reply: "I'm Patheer — a career guidance companion for students and graduates. I use a verified database of courses and career paths (with real WAEC/JAMB requirements, honest salary ranges, and reality checks, not hype) to help you figure out where a course or interest could actually lead. Tell me a course or career to get started, or ask what I can help with."
  },
  {
    patterns: ["what can you do", "what do you do", "how do you work", "how does this work", "how does patheer work", "help", "what can you help with", "what can you help me with"],
    reply: "I can walk you through a course's career paths, or answer specific things like salary, skills needed, day-to-day tasks, challenges, and how to get started in a career. Try naming a course (like \"Computer Science\"), a career (like \"software engineer\"), or ask \"what career path should I explore?\" if you're not sure where to start."
  }
];

function getSmallTalkReply(query) {
  const target = normalized(query);
  const targetWords = target.split(" ").filter(Boolean);

  // Fast path: exact match
  for (const group of SMALL_TALK) {
    if (group.patterns.includes(target)) return group.reply;
  }

  // Fuzzy path: catches minor typos, e.g. "are ypu an ai" -> "are you an ai"
  for (const group of SMALL_TALK) {
    for (const pattern of group.patterns) {
      const patternWords = pattern.split(" ");
      if (patternWords.length !== targetWords.length) continue;
      if (patternWords.every((pw, i) => wordsFuzzyMatch(pw, targetWords[i]))) {
        return group.reply;
      }
    }
  }

  return null;
}

/* ===========================================================
   MAIN INPUT HANDLER
=========================================================== */

async function handleInput(value) {
  const userInput = value.trim();
  if (!userInput) return;
  displayMessage(escapeHtml(userInput), true);

  const smallTalkReply = getSmallTalkReply(userInput);
  if (smallTalkReply) {
    await showTyping();
    displayMessage(smallTalkReply);
    return;
  }

  if (isQuizTriggerQuery(userInput)) {
    startQuiz();
    return;
  }

  const exactCourse = findCourseName(userInput);
  if (exactCourse) {
    displayCourse(exactCourse);
    return;
  }

  const mentionedCourse = findMentionedCourse(userInput);
  if (mentionedCourse) {
    displayCourse(mentionedCourse);
    return;
  }

  // Checked before the fuzzier job/intent matching below so explicit
  // "help me choose" phrasing always resolves correctly and predictably.
  if (isGenericGuidanceQuery(userInput)) {
    await showTyping();
    handleGenericGuidance();
    return;
  }

  // NEW: try answering locally (no AI) before anything else that isn't a direct course match
  const localAnswer = generateLocalAnswer(userInput);
  if (localAnswer) {
    await showTyping();
    displayMessage(escapeHtml(localAnswer));
    return;
  }

  const related = getRelatedCourses(userInput);
  if (related.length) {
    await showTyping();
    displayMessage("I found these relevant courses. Choose one to explore its career paths:");
    showSuggestions(related.slice(0, 5));
    return;
  }

  getAiGuidance(userInput);
}

function sendMessage() {
  const value = inputBox.value;
  inputBox.value = "";
  handleInput(value);
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage();
});

document.querySelectorAll(".prompt-card").forEach((button) => {
  button.addEventListener("click", () => {
    inputBox.value = button.dataset.prompt;
    sendMessage();
  });
});

/* ===========================================================
   BROWSE COURSES (directory view — lets people explore the
   full database without needing to know what to type)
=========================================================== */

// Courses added as trades/vocational or uniformed services don't have
// waecSubjects, so we classify by name rather than touching careerData.js.
const UNIFORMED_SERVICE_COURSES = new Set([
  "Nigerian Armed Forces (Army/Navy/Air Force)",
  "Nigeria Police Force",
  "Nigeria Customs Service",
  "Nigeria Immigration Service",
  "Nigeria Security and Civil Defence Corps (NSCDC)"
]);

const TRADE_COURSES = new Set([
  "Electrical Installation & Maintenance Works",
  "Automobile Technology (Mechatronics)",
  "Welding & Fabrication Engineering",
  "Fashion Design & Garment Making",
  "Catering & Hotel Management",
  "Plumbing",
  "Carpentry",
  "Painting & Decorating",
  "Hairdressing/Cosmetology",
  "Barbing",
  "Baking & Confectionery",
  "Photography",
  "Phone/Computer Repair",
  "Interior Decoration",
  "Event Planning"
]);

const DIGITAL_SKILL_COURSES = new Set([
  "Digital Marketing",
  "Social Media Management",
  "UI/UX Design",
  "Video Editing",
  "Virtual Assistant"
]);

function getCourseCategory(courseName) {
  if (UNIFORMED_SERVICE_COURSES.has(courseName)) return "Uniformed Service";
  if (DIGITAL_SKILL_COURSES.has(courseName)) return "Digital & Creative Skills";
  if (TRADE_COURSES.has(courseName)) return "Trade/Vocational";
  return "Academic";
}

const BROWSE_CATEGORIES = ["All", "Academic", "Trade/Vocational", "Digital & Creative Skills", "Uniformed Service"];
let activeBrowseCategory = "All";

const viewTabs = document.querySelectorAll(".view-tab");
const chatBoxEl = document.getElementById("chat-box");
const inputAreaEl = document.getElementById("chat-form");
const browsePanelEl = document.getElementById("browse-panel");
const browseFiltersEl = document.getElementById("browse-filters");
const browseGridEl = document.getElementById("browse-grid");
const browseCountEl = document.getElementById("browse-count");
const savedPanelEl = document.getElementById("saved-panel");
const savedGridEl = document.getElementById("saved-grid");
const savedCountEl = document.getElementById("saved-count");

function switchView(view) {
  viewTabs.forEach((tab) => {
    const isActive = tab.dataset.view === view;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  chatBoxEl.hidden = view !== "chat";
  inputAreaEl.hidden = view !== "chat";
  browsePanelEl.hidden = view !== "browse";
  savedPanelEl.hidden = view !== "saved";

  if (view === "browse") {
    if (!browseFiltersEl.childElementCount) renderBrowseFilters();
    renderBrowseGrid();
  } else if (view === "saved") {
    renderSavedGrid();
  }
}

function renderBrowseFilters() {
  browseFiltersEl.innerHTML = "";
  BROWSE_CATEGORIES.forEach((category) => {
    const chip = createTextElement("button", category, "browse-filter-chip");
    chip.type = "button";
    if (category === activeBrowseCategory) chip.classList.add("active");
    chip.addEventListener("click", () => {
      activeBrowseCategory = category;
      renderBrowseFilters();
      renderBrowseGrid();
    });
    browseFiltersEl.appendChild(chip);
  });
}

function renderBrowseGrid() {
  const courseNames = Object.keys(careerData).filter((name) => {
    return activeBrowseCategory === "All" || getCourseCategory(name) === activeBrowseCategory;
  });

  browseCountEl.textContent = `${courseNames.length} course${courseNames.length === 1 ? "" : "s"} · ${courseNames.reduce((sum, n) => sum + careerData[n].jobs.length, 0)} career paths`;

  browseGridEl.innerHTML = "";

  if (!courseNames.length) {
    browseGridEl.appendChild(createTextElement("p", "No courses in this category yet.", "browse-empty"));
    return;
  }

  courseNames.forEach((name) => {
    const course = careerData[name];
    const card = document.createElement("article");
    card.className = "browse-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");

    const category = createTextElement("p", getCourseCategory(name), "browse-card-category");
    const title = createTextElement("h4", name);
    const desc = createTextElement("p", course.description);
    const meta = createTextElement("p", `${course.jobs.length} career path${course.jobs.length === 1 ? "" : "s"}`, "browse-card-meta");

    card.append(category, title, desc, meta);

    const openCourse = () => {
      switchView("chat");
      displayMessage(escapeHtml(name), true);
      displayCourse(name);
    };
    card.addEventListener("click", openCourse);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openCourse();
      }
    });

    browseGridEl.appendChild(card);
  });
}

viewTabs.forEach((tab) => {
  tab.addEventListener("click", () => switchView(tab.dataset.view));
});

/* ===========================================================
   SAVED PATHS (bookmarks)
   Stored in the browser's localStorage — tied to this device/
   browser only, since there's no account system yet.
=========================================================== */

const SAVED_PATHS_KEY = "patheer_saved_paths";

function getSavedPaths() {
  try {
    const raw = localStorage.getItem(SAVED_PATHS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn("Could not read saved paths:", error);
    return [];
  }
}

function setSavedPaths(paths) {
  try {
    localStorage.setItem(SAVED_PATHS_KEY, JSON.stringify(paths));
  } catch (error) {
    console.warn("Could not save paths — your browser may be blocking local storage:", error);
  }
}

function isPathSaved(courseName, jobTitle) {
  return getSavedPaths().some((p) => p.courseName === courseName && p.jobTitle === jobTitle);
}

function toggleSavedPath(courseName, jobTitle) {
  const paths = getSavedPaths();
  const index = paths.findIndex((p) => p.courseName === courseName && p.jobTitle === jobTitle);
  if (index === -1) {
    paths.push({ courseName, jobTitle });
  } else {
    paths.splice(index, 1);
  }
  setSavedPaths(paths);
}

function renderSavedGrid() {
  const saved = getSavedPaths().filter((p) => careerData[p.courseName]?.jobs.some((j) => j.title === p.jobTitle));

  savedCountEl.textContent = `${saved.length} saved career path${saved.length === 1 ? "" : "s"}`;
  savedGridEl.innerHTML = "";

  if (!saved.length) {
    savedGridEl.appendChild(createTextElement("p", "Nothing saved yet — open any career path and tap \"Save this path\" to keep it here.", "browse-empty"));
    return;
  }

  saved.forEach(({ courseName, jobTitle }) => {
    const job = careerData[courseName].jobs.find((j) => j.title === jobTitle);
    const card = document.createElement("article");
    card.className = "browse-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");

    const category = createTextElement("p", courseName, "browse-card-category");
    const title = createTextElement("h4", jobTitle);
    const desc = createTextElement("p", job.growth || "");
    const meta = createTextElement("p", formatSalaryLine(job.salary), "browse-card-meta");

    card.append(category, title, desc, meta);

    const openPath = () => {
      switchView("chat");
      displayMessage(escapeHtml(jobTitle), true);
      displayCareerDetail(courseName, job);
    };
    card.addEventListener("click", openPath);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openPath();
      }
    });

    savedGridEl.appendChild(card);
  });
}