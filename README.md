# DocuFlow AI

DocuFlow AI is a full-stack AI document intelligence platform. Users can upload PDF, DOCX, or TXT files and receive a structured analysis report with document classification, summary, key details, missing details, risks, recommended actions, and visual PDF highlights.

## Features

- Upload PDF, DOCX, and TXT files
- Extract text from uploaded documents
- Classify documents as Resume, Invoice, Contract, Report, Form, Letter, Business Document, or Other
- Generate AI summaries using OpenAI
- Extract names, emails, phone numbers, dates, amounts, addresses, organizations, skills, and important terms
- Detect missing details based on document type
- Identify risks or issues
- Recommend next actions
- Show uploaded PDF visual preview in the frontend
- Highlight extracted details inside the PDF text layer
- Deploy frontend and backend separately on Vercel

## Project Structure

```text
Doc_AI_separate_vercel/
├── backend/
│   ├── routes/
│   │   └── documentRoutes.js
│   ├── services/
│   │   ├── analyzeDocument.js
│   │   └── extractText.js
│   ├── server.js
│   ├── package.json
│   ├── vercel.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── package.json
    ├── vite.config.js
    ├── vercel.json
    └── .env.example
```

## Run Locally

### Backend

```bash
cd backend
npm install
copy .env.example .env
```

Add your OpenAI API key in `backend/.env`:

```env
PORT=5000
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4.1-mini
FRONTEND_URL=http://localhost:5173
```

Start backend:

```bash
npm run dev
```

Test:

```text
http://localhost:5000/health
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

In local mode, the frontend automatically calls:

```text
http://localhost:5000/api/documents/analyze
```

## Deploy Backend Separately on Vercel

Create a new Vercel project from this repo and use:

```text
Root Directory: backend
Framework Preset: Other
Build Command: npm install
Output Directory: leave empty
Install Command: npm install
```

Add backend environment variables in Vercel:

```env
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4.1-mini
FRONTEND_URL=https://your-frontend-project.vercel.app
```

After deployment, test:

```text
https://your-backend-project.vercel.app/health
```

Expected:

```json
{
  "message": "Backend health check passed",
  "status": "OK",
  "hasOpenAIKey": true
}
```

## Deploy Frontend Separately on Vercel

Create another Vercel project from the same repo and use:

```text
Root Directory: frontend
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

Add frontend environment variable in Vercel:

```env
VITE_API_URL=https://your-backend-project.vercel.app
```

Do not put your OpenAI key in the frontend.

## Important Notes

- `OPENAI_API_KEY` belongs only in the backend Vercel project.
- `VITE_API_URL` belongs only in the frontend Vercel project.
- PDF visual highlighting works best with text-based PDFs.
- Scanned image PDFs need OCR with bounding boxes, which is not included in this version.
- For backend CORS, set `FRONTEND_URL` to your live frontend Vercel URL and redeploy backend.
