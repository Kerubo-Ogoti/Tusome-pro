const messageList = document.getElementById('message-list');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const saveKeyButton = document.getElementById('save-key');
const apiKeyInput = document.getElementById('api-key');
const clearChatButton = document.getElementById('clear-chat');
const gradeSelect = document.getElementById('grade-select');
const subjectSelect = document.getElementById('subject-select');
const loadLessonButton = document.getElementById('load-lesson');
const voiceToggleButton = document.getElementById('voice-toggle');
const challengeButton = document.getElementById('challenge-button');
const quickPromptButtons = document.querySelectorAll('.quick-prompt-button');
const subjectButtons = document.querySelectorAll('.subject-button');
const diagramButton = document.getElementById('diagram-button');
const videoButton = document.getElementById('video-button');
const mediaOutput = document.getElementById('media-output');
const lessonCountDisplay = document.getElementById('lesson-count');
const messageCountDisplay = document.getElementById('message-count');
const gradeLabel = document.getElementById('grade-label');
const subjectLabel = document.getElementById('subject-label');
const welcomeText = document.getElementById('welcome-text');
const profileNameDisplay = document.getElementById('profile-name');
const profileEmailDisplay = document.getElementById('profile-email');
const editProfileButton = document.getElementById('edit-profile-button');
const guestButton = document.getElementById('guest-button');
const profileModal = document.getElementById('profile-modal');
const closeModalButton = document.getElementById('close-modal');
const modalSaveButton = document.getElementById('modal-save-button');
const modalCancelButton = document.getElementById('modal-cancel-button');
const modalStudentNameInput = document.getElementById('modal-student-name');
const modalStudentEmailInput = document.getElementById('modal-student-email');
const welcomeText = document.getElementById('welcome-text');
const studentNameInput = document.getElementById('student-name');
const studentEmailInput = document.getElementById('student-email');
const loginButton = document.getElementById('login-button');
const guestButton = document.getElementById('guest-button');

let lessonCount = 0;
let messageCount = 0;
let currentGrade = null;
let currentSubject = null;
let currentStudent = null;
let speechRecognition = null;
let voiceEnabled = false;

if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  speechRecognition = new SpeechRecognition();
  speechRecognition.continuous = false;
  speechRecognition.lang = 'en-US';
  speechRecognition.interimResults = false;

  speechRecognition.addEventListener('result', event => {
    const spokenText = event.results[0][0].transcript;
    userInput.value = spokenText;
    sendMessage(spokenText);
  });

  speechRecognition.addEventListener('end', () => {
    if (voiceEnabled) {
      voiceToggleButton.textContent = '🎙️ Voice';
      voiceEnabled = false;
    }
  });
}

const CURRICULUM_PROMPTS = {
  1: {
    english: 'Grade 1 English lesson: practise letter sounds and simple words, read a short sentence, identify the main idea in one sentence, and write a simple sentence about yourself.',
    kiswahili: 'Grade 1 Kiswahili lesson: learn greetings, common words, simple sentences, names of animals and colours, and practice saying short phrases in Kiswahili.',
    mathematics: 'Grade 1 Mathematics lesson: count numbers up to 100, learn number names, add and subtract within 20, recognize shapes and patterns, and compare lengths using everyday objects.',
    science: 'Grade 1 Science lesson: learn to identify living and non-living things, use the five senses, describe the weather, know parts of plants and animals, and explain simple hygiene habits.',
    socialStudies: 'Grade 1 Social Studies lesson: learn about your family, school routines, your community helpers, national symbols, and how to care for the environment around you.',
    religiousEducation: 'Grade 1 Religious Education lesson: learn Bible and Quran stories about kindness, respect, sharing, prayer, and honest behaviour in school and at home.',
    agriculture: 'Grade 1 Agriculture lesson: learn names of common crops and farm animals, the parts of a plant, how to plant a seed, and why it is important to protect soil and water.',
    creativeArts: 'Grade 1 Creative Arts lesson: practise drawing, colouring, singing, dancing, and telling short stories about your pictures and ideas.'
  },
  2: {
    english: 'Grade 2 English lesson: practise phonics and word families, read a short story, answer basic questions about the story, and write a short sentence using new words.',
    kiswahili: 'Grade 2 Kiswahili lesson: practise simple Kiswahili vocabulary, read and understand a short story, use common verbs, and write short Kiswahili sentences.',
    mathematics: 'Grade 2 Mathematics lesson: count and write numbers to 100, add and subtract two-digit numbers, recognise even and odd numbers, study simple patterns, and learn about money using coins.',
    science: 'Grade 2 Science lesson: learn about body parts, how plants grow, animals and their homes, sources of water, and simple health and hygiene rules.',
    socialStudies: 'Grade 2 Social Studies lesson: explore your community, local services, transport, directions, and how families and schools work together in Kenya.',
    religiousEducation: 'Grade 2 Religious Education lesson: learn stories and values from the Bible and Quran that teach kindness, forgiveness, prayer, and building strong friendships.',
    agriculture: 'Grade 2 Agriculture lesson: learn how seeds grow into plants, look after a vegetable garden, name farm animals, and understand why we must keep our farm clean.',
    creativeArts: 'Grade 2 Creative Arts lesson: practise making simple crafts, sing songs, act out short plays, and describe colours, shapes, and feelings in your art.'
  },
  3: {
    english: 'Grade 3 English lesson: read a short passage, find the main idea, practise nouns and verbs, write a short paragraph, and learn new vocabulary with examples.',
    kiswahili: 'Grade 3 Kiswahili lesson: read a Kiswahili story, answer comprehension questions, practise verb forms, and write a short Kiswahili paragraph.',
    mathematics: 'Grade 3 Mathematics lesson: practise multiplication and division facts, add and subtract three-digit numbers, work with simple fractions, tell time, and use money to solve problems.',
    science: 'Grade 3 Science lesson: learn about plant and animal life cycles, the human body, the water cycle, materials around us, and how to stay healthy.',
    socialStudies: 'Grade 3 Social Studies lesson: study maps, local landmarks, community helpers, Kenyan culture, and how to be a good citizen in your school and neighbourhood.',
    religiousEducation: 'Grade 3 Religious Education lesson: learn Bible and Quran stories about honesty, respect, caring, and teamwork, and talk about how these values help your family and community.',
    agriculture: 'Grade 3 Agriculture lesson: learn about types of crops, basic soil and water use, planting methods, and how to care for animals and gardens on the farm.',
    creativeArts: 'Grade 3 Creative Arts lesson: create more detailed drawings, practise singing songs, perform a short skit, and learn how art can show feelings and everyday life.'
  },
  4: {
    english: 'Grade 4 English lesson: read an informative passage, answer comprehension questions, practise grammar like adjectives and tenses, and write a clear paragraph or short story.',
    kiswahili: 'Grade 4 Kiswahili lesson: read a Kiswahili passage, identify key words, practise sentence structure, and write a short essay about a familiar topic.',
    mathematics: 'Grade 4 Mathematics lesson: multiply and divide larger numbers, work with fractions, measure length and mass, study shapes and symmetry, and interpret simple tables or graphs.',
    science: 'Grade 4 Science lesson: learn about ecosystems, electricity, food chains, the human digestive system, and properties of materials like solids and liquids.',
    socialStudies: 'Grade 4 Social Studies lesson: study Kenyan history, government, national symbols, transport and communication, and how communities solve problems together.',
    religiousEducation: 'Grade 4 Religious Education lesson: learn stories and teachings from the Bible and Quran about peace, responsibility, prayer, and helping those in need.',
    agriculture: 'Grade 4 Agriculture lesson: learn how crops are planted and harvested, how to care for soil, the importance of trees, and simple farm planning.',
    creativeArts: 'Grade 4 Creative Arts lesson: practise drawing with different materials, learn about music and dance, perform a short role play, and create a simple artwork with ideas.'
  },
  5: {
    english: 'Grade 5 English lesson: read a longer passage, identify facts and opinions, practise reported speech and more complex sentences, and write a well-organised paragraph or letter.',
    kiswahili: 'Grade 5 Kiswahili lesson: read stories and poems, practise grammar and vocabulary, write a logical story or letter, and discuss meanings of proverbs.',
    mathematics: 'Grade 5 Mathematics lesson: work with decimals and fractions, solve percentage and ratio problems, calculate area and perimeter, and read graphs and data.',
    science: 'Grade 5 Science lesson: learn about energy, sound, light, the environment, plant reproduction, and how people can care for the earth.',
    socialStudies: 'Grade 5 Social Studies lesson: study Kenya\'s geography, resources, climate zones, civic duties, and how communities develop with roads and services.',
    religiousEducation: 'Grade 5 Religious Education lesson: learn moral teachings from the Bible and Quran, discuss fairness, respect, forgiveness, and how to promote peace at school and in the family.',
    agriculture: 'Grade 5 Agriculture lesson: learn about sustainable farming, crop rotation, water conservation, caring for animals, and how to grow a home garden with vegetables.',
    creativeArts: 'Grade 5 Creative Arts lesson: practise drawing and painting techniques, study local cultural art, perform music or drama, and design a creative class project.'
  },
  6: {
    english: 'Grade 6 English lesson: read longer texts, identify main ideas and details, practise complex sentences, write essays or speeches, and use good vocabulary in your writing.',
    kiswahili: 'Grade 6 Kiswahili lesson: read and analyse Kiswahili stories and poems, practise writing longer compositions, summaries, letters, and use strong Kiswahili vocabulary.',
    mathematics: 'Grade 6 Mathematics lesson: work with algebra, geometry, probability, statistics, decimals and percentages, and solve real-world maths problems step by step.',
    science: 'Grade 6 Science lesson: learn about energy forms, matter and materials, the environment, reproduction, and healthy living with examples and simple experiments.',
    socialStudies: 'Grade 6 Social Studies lesson: study citizenship, national development, Kenyan economy, global connections, leadership, and how people can contribute to their country.',
    religiousEducation: 'Grade 6 Religious Education lesson: learn values from different faiths, discuss tolerance, justice, peace, community service, and how to act responsibly in daily life.',
    agriculture: 'Grade 6 Agriculture lesson: learn about food security, crop rotation, tree planting, farm planning, soil conservation, and how to protect the environment for future generations.',
    creativeArts: 'Grade 6 Creative Arts lesson: create combined art and music projects, study different art forms, practise performance skills, and explain how art reflects culture and values.'
  }
};

const savedKey = localStorage.getItem('tusomeOpenAIKey');
const savedStudentName = localStorage.getItem('tusomeStudentName');
const savedStudentEmail = localStorage.getItem('tusomeStudentEmail');
if (savedKey) {
  apiKeyInput.value = savedKey;
}
if (savedStudentName) {
  currentStudent = savedStudentName;
}
updateWelcomeText();
updateProfileDisplay();

gradeSelect.addEventListener('change', () => {
  currentGrade = gradeSelect.value || null;
  currentSubject = null;
  subjectSelect.value = '';
  updateDashboard();
});

subjectSelect.addEventListener('change', () => {
  currentSubject = subjectSelect.value || null;
  updateDashboard();
});

function createMessage(content, role) {
  const messageEl = document.createElement('article');
  messageEl.className = `message ${role}`;
  const label = document.createElement('strong');
  label.textContent = role === 'user' ? 'You' : 'Tutor';
  const body = document.createElement('p');
  body.textContent = content;
  messageEl.append(label, body);
  return messageEl;
}

function scrollChatToBottom() {
  messageList.scrollTop = messageList.scrollHeight;
}

function setLoadingMessage() {
  const loader = createMessage('Thinking...', 'assistant');
  loader.id = 'loading-message';
  messageList.appendChild(loader);
  scrollChatToBottom();
  return loader;
}

function removeLoadingMessage() {
  const current = document.getElementById('loading-message');
  if (current) current.remove();
}

function updateDashboard() {
  lessonCountDisplay.textContent = lessonCount;
  messageCountDisplay.textContent = messageCount;
  gradeLabel.textContent = currentGrade ? `Grade ${currentGrade}` : 'Grade -';
  subjectLabel.textContent = currentSubject ? `${formatSubject(currentSubject)}` : 'Subject -';
}

function updateWelcomeText() {
  if (currentStudent) {
    welcomeText.textContent = `Welcome back, ${currentStudent}! Ready to study?`;
  } else {
    welcomeText.textContent = 'Welcome! Login or continue as a guest to save your learning progress.';
  }
}

function updateProfileDisplay() {
  profileNameDisplay.textContent = currentStudent || 'Guest learner';
  profileEmailDisplay.textContent = savedStudentEmail || 'Not set';
}

function openProfileModal() {
  modalStudentNameInput.value = currentStudent || '';
  modalStudentEmailInput.value = savedStudentEmail || '';
  profileModal.classList.remove('hidden');
  profileModal.setAttribute('aria-hidden', 'false');
  modalStudentNameInput.focus();
}

function closeProfileModal() {
  profileModal.classList.add('hidden');
  profileModal.setAttribute('aria-hidden', 'true');
}

function formatSubject(subjectKey) {
  return subjectKey
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, s => s.toUpperCase());
}

function renderMediaOutput(html) {
  mediaOutput.innerHTML = html;
}

function getDiagramHtml(grade, subject) {
  const title = `Diagram guide for Grade ${grade} ${formatSubject(subject)}`;
  let instructions = '';
  let svg = '';

  switch (subject) {
    case 'mathematics':
      instructions = 'Draw a number line from 0 to 10. Mark the start and end, then add arrows for addition or subtraction steps. Use colours to label each number and the operation.';
      svg = `
        <svg viewBox="0 0 420 140" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="420" height="140" fill="rgba(8,15,30,0.95)" rx="18" />
          <line x1="30" y1="100" x2="390" y2="100" stroke="#60a5fa" stroke-width="6" stroke-linecap="round" />
          ${Array.from({ length: 11 }, (_, i) => `<line x1="${30 + i * 33.6}" y1="92" x2="${30 + i * 33.6}" y2="108" stroke="#7dd3fc" stroke-width="3" />`).join('')}
          ${Array.from({ length: 11 }, (_, i) => `<text x="${30 + i * 33.6}" y="126" text-anchor="middle" fill="#cbd5e1" font-size="16">${i}</text>`).join('')}
        </svg>
      `;
      break;
    case 'science':
      instructions = 'Draw a simple plant. Start with roots, then stem, leaves, and a flower. Add the sun above and label each part with arrows.';
      svg = `
        <svg viewBox="0 0 420 140" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="420" height="140" fill="rgba(8,15,30,0.95)" rx="18" />
          <circle cx="330" cy="30" r="20" fill="#fbbf24" />
          <circle cx="320" cy="25" r="8" fill="#fef9c3" />
          <path d="M210 120 C205 90 205 70 210 55" stroke="#34d399" stroke-width="8" fill="none" />
          <path d="M210 55 C230 35 260 40 270 60" stroke="#4ade80" stroke-width="10" fill="none" />
          <path d="M210 65 C190 45 160 50 150 70" stroke="#4ade80" stroke-width="10" fill="none" />
          <circle cx="210" cy="40" r="10" fill="#e2e8f0" />
          <line x1="210" y1="120" x2="210" y2="130" stroke="#fff" stroke-width="2" />
        </svg>
      `;
      break;
    case 'socialStudies':
      instructions = 'Draw a small community map with a school, home, road, and tree. Label each place to show how people move and learn around you.';
      svg = `
        <svg viewBox="0 0 420 140" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="420" height="140" fill="rgba(8,15,30,0.95)" rx="18" />
          <rect x="50" y="70" width="80" height="40" fill="#60a5fa" rx="10" />
          <text x="90" y="96" text-anchor="middle" fill="#0f172a" font-size="12">School</text>
          <rect x="220" y="60" width="70" height="45" fill="#f97316" rx="10" />
          <text x="255" y="88" text-anchor="middle" fill="#0f172a" font-size="12">Home</text>
          <path d="M130 90 L210 90" stroke="#7dd3fc" stroke-width="6" stroke-linecap="round" />
          <path d="M210 90 L220 65" stroke="#7dd3fc" stroke-width="6" stroke-linecap="round" />
          <path d="M210 90 L280 90" stroke="#7dd3fc" stroke-width="6" stroke-linecap="round" />
          <circle cx="280" cy="45" r="13" fill="#4ade80" />
        </svg>
      `;
      break;
    case 'creativeArts':
      instructions = 'Draw a palette with bright colours, then sketch a simple shape and add patterns. Use your imagination to make the picture lively.';
      svg = `
        <svg viewBox="0 0 420 140" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="420" height="140" fill="rgba(8,15,30,0.95)" rx="18" />
          <ellipse cx="220" cy="80" rx="110" ry="50" fill="#0f172a" stroke="#60a5fa" stroke-width="6" />
          <circle cx="160" cy="60" r="10" fill="#fda4af" />
          <circle cx="190" cy="90" r="10" fill="#facc15" />
          <circle cx="240" cy="55" r="10" fill="#34d399" />
          <circle cx="280" cy="85" r="10" fill="#60a5fa" />
        </svg>
      `;
      break;
    default:
      instructions = `Draw a simple diagram to explain ${formatSubject(subject)}. Start with big shapes, label the parts clearly, and use different colours for each part.`;
      svg = `
        <svg viewBox="0 0 420 140" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="420" height="140" fill="rgba(8,15,30,0.95)" rx="18" />
          <circle cx="120" cy="70" r="28" fill="#60a5fa" opacity="0.7" />
          <rect x="210" y="40" width="120" height="70" rx="16" fill="#38bdf8" opacity="0.7" />
          <polygon points="320,110 360,60 380,110" fill="#7dd3fc" opacity="0.75" />
        </svg>
      `;
      break;
  }

  return `
    <div class="diagram-preview">
      <h3>${title}</h3>
      <p class="diagram-instructions">${instructions}</p>
      ${svg}
    </div>
  `;
}

function getVideoHtml(grade, subject) {
  const searchTerm = encodeURIComponent(`Kenya CBC Grade ${grade} ${formatSubject(subject)} lesson`);
  const baseUrl = `https://www.youtube.com/results?search_query=${searchTerm}`;

  return `
    <div>
      <h3>Video resources for Grade ${grade} ${formatSubject(subject)}</h3>
      <p>Open these sample video searches in a new tab to watch lessons and tutorials.</p>
      <ul class="media-list">
        <li><a href="${baseUrl}" target="_blank" rel="noopener">YouTube search: Grade ${grade} ${formatSubject(subject)} lesson</a></li>
        <li><a href="${baseUrl}%20Kenya%20CBC" target="_blank" rel="noopener">YouTube search: Kenya CBC Grade ${grade} ${formatSubject(subject)}</a></li>
        <li><a href="${baseUrl}%20explanation" target="_blank" rel="noopener">YouTube search: ${formatSubject(subject)} explanation for grade ${grade}</a></li>
      </ul>
    </div>
  `;
}

function getCurriculumPrompt(grade, subject) {
  if (!grade || !subject) {
    return null;
  }

  const gradePrompt = CURRICULUM_PROMPTS[grade];
  if (!gradePrompt) return null;

  const subjectPrompt = gradePrompt[subject];
  if (!subjectPrompt) return null;

  return `${subjectPrompt} Include one or two practice questions and a short explanation that is easy for a Kenyan learner in grade ${grade} to understand.`;
}

async function fetchTutorAnswer(question) {
  const trimmedKey = apiKeyInput.value.trim();

  if (!trimmedKey) {
    return generateFallbackAnswer(question);
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${trimmedKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are a friendly AI tutor for Kenyan learners in grades 1 through 6. Provide clear, curriculum-aligned explanations, examples, and practice questions.' },
          { role: 'user', content: question }
        ],
        max_tokens: 450,
        temperature: 0.72
      })
    });

    if (!response.ok) {
      throw new Error(`Response error ${response.status}`);
    }

    const data = await response.json();
    const answer = data?.choices?.[0]?.message?.content;
    return answer || 'I could not get a good answer. Please try again or check the API key.';
  } catch (error) {
    console.warn('OpenAI request failed:', error);
    return `I could not reach the remote tutor. ${generateFallbackAnswer(question)}`;
  }
}

function generateFallbackAnswer(question) {
  const prompt = question.toLowerCase();

  if (prompt.includes('grade') && prompt.match(/grade\s*[1-6]/)) {
    return 'Choose a grade and subject, and the tutor will give you a short lesson that matches the Kenya CBC curriculum for that level.';
  }

  if (prompt.includes('english') || prompt.includes('kiswahili')) {
    return 'For language learning, practise reading short texts, answering questions, and writing simple sentences using the words you know. Start with one sentence at a time and build your vocabulary.';
  }

  if (prompt.includes('mathematics') || prompt.includes('add') || prompt.includes('subtract') || prompt.includes('multiply') || prompt.includes('divide')) {
    return 'In mathematics, solve problems step by step. Write down each number, choose the correct operation, and check your answer. Practice with small numbers first before trying larger ones.';
  }

  if (prompt.includes('science') || prompt.includes('plants') || prompt.includes('animals') || prompt.includes('weather')) {
    return 'Science is about observing and asking why. Describe what you see, compare things, and think about how they grow or change. Use simple examples from everyday life.';
  }

  if (prompt.includes('social') || prompt.includes('community') || prompt.includes('citizen')) {
    return 'Social Studies helps you understand people, places, and how communities work. Think about your family, school, and neighbourhood, and how everyone can be kind and responsible.';
  }

  if (prompt.includes('religious') || prompt.includes('faith') || prompt.includes('moral')) {
    return 'Religious Education teaches values like kindness, honesty, and respect. Focus on stories and actions that help you be a good friend and a caring member of your family.';
  }

  if (prompt.includes('agriculture') || prompt.includes('plant') || prompt.includes('farm')) {
    return 'Agriculture teaches you how plants and animals grow, how to care for a garden, and why we protect the soil and water around us.';
  }

  if (prompt.includes('creative') || prompt.includes('art') || prompt.includes('draw') || prompt.includes('song')) {
    return 'Creative Arts helps you express ideas through drawings, music, drama, and stories. Try making something with colours, sounds, or movements.';
  }

  return 'Great question! Choose a grade and subject to get a Kenya CBC aligned lesson, or ask the tutor directly for help with a specific topic.';
}

async function sendMessage(question) {
  if (!question.trim()) return;

  messageList.appendChild(createMessage(question, 'user'));
  messageCount += 1;
  updateDashboard();
  const loading = setLoadingMessage();
  userInput.value = '';
  scrollChatToBottom();

  const answer = await fetchTutorAnswer(question);
  removeLoadingMessage();
  messageList.appendChild(createMessage(answer, 'assistant'));
  messageCount += 1;
  updateDashboard();
  scrollChatToBottom();
}

chatForm.addEventListener('submit', async event => {
  event.preventDefault();
  await sendMessage(userInput.value);
});

saveKeyButton.addEventListener('click', () => {
  const keyValue = apiKeyInput.value.trim();
  if (keyValue) {
    localStorage.setItem('tusomeOpenAIKey', keyValue);
    saveKeyButton.textContent = 'Saved';
    setTimeout(() => {
      saveKeyButton.textContent = 'Save Key';
    }, 1500);
  }
});

editProfileButton.addEventListener('click', () => {
  openProfileModal();
});

closeModalButton.addEventListener('click', () => {
  closeProfileModal();
});

modalCancelButton.addEventListener('click', () => {
  closeProfileModal();
});

modalSaveButton.addEventListener('click', () => {
  const name = modalStudentNameInput.value.trim();
  const email = modalStudentEmailInput.value.trim();

  if (!name) {
    alert('Please enter your name to save your profile.');
    return;
  }

  currentStudent = name;
  localStorage.setItem('tusomeStudentName', name);
  localStorage.setItem('tusomeStudentEmail', email);
  updateWelcomeText();
  updateProfileDisplay();
  closeProfileModal();
  messageList.appendChild(createMessage(`Profile saved for ${name}.`, 'assistant'));
  scrollChatToBottom();
});

guestButton.addEventListener('click', () => {
  currentStudent = null;
  localStorage.removeItem('tusomeStudentName');
  localStorage.removeItem('tusomeStudentEmail');
  updateWelcomeText();
  updateProfileDisplay();
  messageList.appendChild(createMessage('Continuing as guest. You can still learn without logging in.', 'assistant'));
  scrollChatToBottom();
});

loadLessonButton.addEventListener('click', () => {
  currentGrade = gradeSelect.value;
  currentSubject = subjectSelect.value;
  const grade = gradeSelect.value;
  const subject = subjectSelect.value;
  const prompt = getCurriculumPrompt(grade, subject);

  if (!prompt) {
    messageList.appendChild(createMessage('Please select both a grade and a subject to start a lesson.', 'assistant'));
    scrollChatToBottom();
    return;
  }

  currentGrade = grade;
  currentSubject = subject;
  lessonCount += 1;
  updateDashboard();
  renderMediaOutput('');
  sendMessage(prompt);
});

clearChatButton.addEventListener('click', () => {
  messageList.innerHTML = '';
  userInput.focus();
});

voiceToggleButton.addEventListener('click', () => {
  if (!speechRecognition) {
    alert('Speech recognition is not supported in this browser.');
    return;
  }

  voiceEnabled = !voiceEnabled;
  voiceToggleButton.textContent = voiceEnabled ? '⏹ Stop' : '🎙️ Voice';

  if (voiceEnabled) {
    speechRecognition.start();
  } else {
    speechRecognition.stop();
  }
});

diagramButton.addEventListener('click', () => {
  const grade = gradeSelect.value;
  const subject = subjectSelect.value;

  if (!grade || !subject) {
    renderMediaOutput('<p>Please select both a grade and a subject to view a diagram guide.</p>');
    return;
  }

  currentGrade = grade;
  currentSubject = subject;
  renderMediaOutput(getDiagramHtml(grade, subject));
});

videoButton.addEventListener('click', () => {
  const grade = gradeSelect.value;
  const subject = subjectSelect.value;

  if (!grade || !subject) {
    renderMediaOutput('<p>Please select both a grade and a subject to view video resources.</p>');
    return;
  }

  currentGrade = grade;
  currentSubject = subject;
  renderMediaOutput(getVideoHtml(grade, subject));
});

challengeButton.addEventListener('click', () => {
  const grade = gradeSelect.value;
  const subject = subjectSelect.value;

  if (!grade || !subject) {
    messageList.appendChild(createMessage('Please choose a grade and subject before generating a daily challenge.', 'assistant'));
    scrollChatToBottom();
    return;
  }

  const challengePrompt = `Create a daily challenge for grade ${grade} ${formatSubject(subject)}. Include one problem, one quick explanation, and one fun tip for the learner.`;
  currentGrade = grade;
  currentSubject = subject;
  lessonCount += 1;
  updateDashboard();
  sendMessage(challengePrompt);
});

quickPromptButtons.forEach(button => {
  button.addEventListener('click', () => {
    const prompt = button.dataset.prompt;
    if (!prompt) return;

    const grade = gradeSelect.value;
    const subject = subjectSelect.value;
    const subjectIntro = grade && subject ? ` for grade ${grade} ${formatSubject(subject)}` : '';
    sendMessage(`${prompt}${subjectIntro}.`);
  });
});

subjectButtons.forEach(button => {
  button.addEventListener('click', () => {
    const grade = gradeSelect.value;
    const subject = button.dataset.subject;
    const prompt = getCurriculumPrompt(grade, subject);

    if (!grade) {
      messageList.appendChild(createMessage('Please choose a grade first before selecting a subject.', 'assistant'));
      scrollChatToBottom();
      return;
    }

    currentGrade = grade;
    currentSubject = subject;
    subjectSelect.value = subject;
    lessonCount += 1;
    updateDashboard();
    sendMessage(prompt);
  });
});

if (!savedKey) {
  const notice = createMessage('Tip: Add an OpenAI API key to get live GPT-style answers. Otherwise, the tutor will use local smart fallback responses.', 'assistant');
  messageList.appendChild(notice);
}
