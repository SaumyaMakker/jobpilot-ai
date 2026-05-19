require('dotenv').config();

const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');

const app = express();

app.use(cors());
app.use(express.json());

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

app.post('/api/generate-cover-letter', async (req, res) => {

    try {

        const {
            jobDescription,
            resumeText
        } = req.body;

        const prompt = `
Generate a professional cover letter.

Resume:
${resumeText}

Job Description:
${jobDescription}
`;

        const completion =
            await client.chat.completions.create({
                model: 'gpt-4.1-mini',
                messages: [
                    {
                        role: 'user',
                        content: prompt
                    }
                ]
            });

        res.json({
            coverLetter:
                completion.choices[0].message.content
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});