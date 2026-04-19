import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import ollama from 'ollama';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Root Route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Chat API Endpoint
app.post('/api/chat', async (req, res) => {
    const { message, history, model, images } = req.body;

    try {
        // Construct messages for Ollama
        const chatMessages = (history || []).map(entry => ({
            role: entry.role === 'user' ? 'user' : 'assistant',
            content: entry.text
        }));

        chatMessages.push({
            role: 'user',
            content: message || '', // Message can be empty if only image is sent
            images: images || []    // Add image data if present
        });

        const selectedModel = model || 'llama3.2';
        console.log(`Using model: ${selectedModel}${images?.length ? ' with image' : ''}`);

        const response = await ollama.chat({
            model: selectedModel,
            messages: chatMessages,
        });

        res.json({ text: response.message.content });
    } catch (error) {
        console.error('Ollama API Error:', error);
        res.status(500).json({ 
            error: 'Failed to generate response',
            details: error.message 
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log('Using local AI model (Ollama: llama3.2)');
});
