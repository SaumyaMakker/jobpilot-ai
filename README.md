# JobPilot AI

AI-powered Chrome extension that:
- Reads job descriptions from LinkedIn/Naukri
- Uploads resumes
- Generates AI cover letters
- Calculates job match scores

## Project Structure

- extension/ -> Chrome extension
- backend/ -> Node.js API
- dashboard/ -> React dashboard

## Quick Start

### Backend
```bash
cd backend
npm install
npm start
```

### Extension
1. Open chrome://extensions
2. Enable Developer Mode
3. Click Load Unpacked
4. Select extension folder

## Environment Variables

Create backend/.env

```env
OPENAI_API_KEY=your_key
PORT=5000
```