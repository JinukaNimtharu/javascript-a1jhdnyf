const messages = document.getElementById('messages');
const input = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const voiceBtn = document.getElementById('voiceBtn');

let history = JSON.parse(localStorage.getItem('superAI_history') || '[]');

// Display messages
function addMessage(text, type, save = true) {
  const div = document.createElement('div');
  div.className = 'message ' + type;
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;

  if (save) {
    history.push({ text, type });
    localStorage.setItem('superAI_history', JSON.stringify(history));
  }
}

// Load previous chats
function loadHistory() {
  messages.innerHTML = '';

  if (history.length === 0) {
    addMessage('Welcome to SUPER AI PRO! 🤖', 'bot');
    return;
  }

  history.forEach((item) => {
    addMessage(item.text, item.type, false);
  });
}

// Basic replies (AI connection will be added separately)
function getReply(text) {
  const msg = text.toLowerCase();

  if (msg.includes('hello') || msg.includes('hi')) {
    return 'Hello! 👋 Welcome to SUPER AI PRO!';
  }

  if (msg.includes('කොහොමද')) {
    return 'මම හොඳින්! ඔයාට කොහොමද? 😊';
  }

  if (msg.includes('ඔයා කවුද')) {
    return 'මම SUPER AI PRO! 🤖';
  }

  return 'ඔයාගේ පණිවිඩය ලැබුණා! 😊';
}

// Send message
function sendMessage() {
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, 'user');
  input.value = '';

  setTimeout(() => {
    const reply = getReply(text);
    addMessage(reply, 'bot');
    speak(reply);
  }, 400);
}

// Voice output
function speak(text) {
  if (!('speechSynthesis' in window)) return;

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = /[\u0D80-\u0DFF]/.test(text) ? 'si-LK' : 'en-US';

  window.speechSynthesis.speak(speech);
}

// Voice input
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (voiceBtn && SpeechRecognition) {
  voiceBtn.addEventListener('click', () => {
    const recognition = new SpeechRecognition();
    recognition.lang = 'si-LK';
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      input.value = event.results[0][0].transcript;
      sendMessage();
    };

    recognition.onerror = () => {
      addMessage('Voice recognition failed. Please try again.', 'bot');
    };

    recognition.start();
  });
} else {
  voiceBtn.disabled = true;
  voiceBtn.title = 'Voice recognition is not supported';
}

// Button events
sendBtn.addEventListener('click', sendMessage);

input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') sendMessage();
});

// Start
loadHistory();
