const messagesContainer = document.getElementById('messages-container');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const welcomeScreen = document.getElementById('welcome-screen');
const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menu-toggle');
const newChatBtn = document.getElementById('new-chat-btn');
const suggestionCards = document.querySelectorAll('.suggestion-card');

// New Multimodal Elements
const modelSelect = document.getElementById('model-select');
const micBtn = document.getElementById('mic-btn');
const galleryBtn = document.getElementById('gallery-btn');
const imageUpload = document.getElementById('image-upload');
const imagePreviewContainer = document.getElementById('image-preview-container');
const imagePreview = document.getElementById('image-preview');
const removeImageBtn = document.getElementById('remove-image-btn');

let chatHistory = [];
let currentImageBase64 = null;
let isRecording = false;

// --- Image Handling ---

galleryBtn.addEventListener('click', () => imageUpload.click());

imageUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            currentImageBase64 = event.target.result.split(',')[1];
            imagePreview.src = event.target.result;
            imagePreviewContainer.classList.remove('hidden');
            // Auto-switch to Moondream for vision
            modelSelect.value = 'moondream';
            checkInput();
        };
        reader.readAsDataURL(file);
    }
});

removeImageBtn.addEventListener('click', () => {
    currentImageBase64 = null;
    imagePreviewContainer.classList.add('hidden');
    imagePreview.src = '';
    imageUpload.value = '';
    // Optional: Switch back to Llama if no image
    modelSelect.value = 'llama3.2';
    checkInput();
});

// --- Speech-to-Text (STT) ---

if ('webkitSpeechRecognition' in window) {
    const recognition = new webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
        isRecording = true;
        micBtn.classList.add('recording');
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        userInput.value += (userInput.value ? ' ' : '') + transcript;
        checkInput();
    };

    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        stopRecording();
    };

    recognition.onend = () => {
        stopRecording();
    };

    micBtn.addEventListener('click', () => {
        if (isRecording) {
            recognition.stop();
        } else {
            recognition.start();
        }
    });

    function stopRecording() {
        isRecording = false;
        micBtn.classList.remove('recording');
    }
} else {
    micBtn.style.display = 'none';
    console.warn('Speech recognition not supported in this browser.');
}

// --- Text-to-Speech (TTS) ---

function speak(text) {
    if ('speechSynthesis' in window) {
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        window.speechSynthesis.speak(utterance);
    }
}

// --- UI Logic ---

function checkInput() {
    userInput.style.height = 'auto';
    userInput.style.height = userInput.scrollHeight + 'px';
    sendBtn.disabled = userInput.value.trim() === '' && !currentImageBase64;
}

userInput.addEventListener('input', checkInput);

menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
});

newChatBtn.addEventListener('click', () => {
    messagesContainer.innerHTML = '';
    messagesContainer.appendChild(welcomeScreen);
    chatHistory = [];
    currentImageBase64 = null;
    imagePreviewContainer.classList.add('hidden');
    userInput.value = '';
    checkInput();
});

suggestionCards.forEach(card => {
    card.addEventListener('click', () => {
        userInput.value = card.getAttribute('data-prompt');
        checkInput();
        sendMessage();
    });
});

userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

sendBtn.addEventListener('click', sendMessage);

// --- API Logic ---

async function sendMessage() {
    const message = userInput.value.trim();
    if (!message && !currentImageBase64) return;

    if (welcomeScreen.parentNode) {
        welcomeScreen.remove();
    }

    // Add user message to UI
    addMessageToUI('user', message, currentImageBase64);
    
    // Store image locally for request then clear
    const imageToSend = currentImageBase64;
    const selectedModel = modelSelect.value;
    
    // Reset inputs
    userInput.value = '';
    currentImageBase64 = null;
    imagePreviewContainer.classList.add('hidden');
    checkInput();

    const typingIndicator = addTypingIndicator();

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                message: message,
                history: chatHistory,
                model: selectedModel,
                images: imageToSend ? [imageToSend] : []
            })
        });

        typingIndicator.remove();
        const data = await response.json();
        
        if (response.status === 429) {
            addMessageToUI('ai', '⚠️ **Rate Limit Reached**: Please wait about 60 seconds. (Free Tier limit)');
            return;
        }

        if (data.error) {
            addMessageToUI('ai', `**Error**: ${data.details || data.error}`);
        } else {
            addMessageToUI('ai', data.text);
            // Update history
            chatHistory.push({ role: 'user', text: message });
            chatHistory.push({ role: 'ai', text: data.text });
        }
    } catch (error) {
        typingIndicator.remove();
        addMessageToUI('ai', 'Sorry, I encountered a connection error. Check your server.');
    }
}

function addMessageToUI(role, text, imageData = null) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'avatar';
    avatar.innerHTML = role === 'ai' ? '<i class="fa-solid fa-wand-magic-sparkles"></i>' : 'S';
    
    const content = document.createElement('div');
    content.className = 'content';
    
    // If there's an image, add it first
    if (imageData) {
        const img = document.createElement('img');
        img.src = `data:image/png;base64,${imageData}`;
        img.className = 'bubble-image';
        content.appendChild(img);
    }

    if (text) {
        const textSpan = document.createElement('span');
        let formattedText = text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\n/g, '<br>');
        textSpan.innerHTML = formattedText;
        content.appendChild(textSpan);
    }

    // Add Speak button for AI
    if (role === 'ai') {
        const controls = document.createElement('div');
        controls.className = 'ai-controls';
        const speakBtn = document.createElement('button');
        speakBtn.className = 'speak-btn';
        speakBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i> Listen';
        speakBtn.onclick = () => speak(text);
        controls.appendChild(speakBtn);
        content.appendChild(controls);
    }
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function addTypingIndicator() {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message ai';
    const avatar = document.createElement('div');
    avatar.className = 'avatar';
    avatar.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i>';
    const content = document.createElement('div');
    content.className = 'content';
    content.innerHTML = `<div class="typing"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div>`;
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    return messageDiv;
}
