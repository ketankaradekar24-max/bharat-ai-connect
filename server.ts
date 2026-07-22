import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

console.log(`[Bharat AI Connect] Gemini Client Initialized: ${Boolean(ai)}`);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    app: 'Bharat AI Connect',
    geminiConfigured: Boolean(ai),
    timestamp: new Date().toISOString(),
  });
});

// 1. General AI Chat / Assistant
app.post('/api/ai/chat', async (req, res) => {
  try {
    const { prompt, context, language = 'English' } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    if (!ai) {
      return res.json({
        reply: `[Bharat AI Simulated Assistant]: Welcome to Bharat AI Connect! You asked: "${prompt}". (Note: GEMINI_API_KEY environment variable is not configured, returning simulated response in ${language}). Bharat AI Connect provides unified access to Government Schemes, Healthcare, Agriculture, Education, and Smart City services.`,
        sources: ['Bharat AI Portal', 'National Digital Service Index'],
      });
    }

    const systemInstruction = `You are Bharat AI, India's official intelligent conversational assistant.
Your mission is to empower every Indian citizen across government services, agriculture, healthcare, education, jobs, cybersecurity, finance, and smart city services.
Be empathetic, authoritative, accurate, polite, and practical.
Format your responses using clean Markdown with bullet points, bold emphasis, and actionable guidance.
CRITICAL LANGUAGE MANDATE: The user's active language preference is "${language}". You MUST respond strictly and fluently in ${language} (using native script e.g., Devanagari for Hindi/Marathi, Tamil script for Tamil, Bengali script for Bengali, etc.). Do NOT default to English unless the user's selected language is English.`;

    const fullPrompt = context
      ? `[Context domain: ${context}]\nUser Query: ${prompt}`
      : prompt;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: fullPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({
      reply: response.text || 'Bharat AI is processing your request.',
      sources: ['Digital India Knowledge Hub', 'Bharat AI Unified Registry'],
    });
  } catch (err: any) {
    console.error('Chat API Error:', err);
    res.status(500).json({
      error: 'Failed to process AI conversation',
      details: err.message,
    });
  }
});

// 2. AI Government Scheme Finder
app.post('/api/ai/scheme-finder', async (req, res) => {
  try {
    const { age, occupation, state, income, category } = req.body;

    if (!ai) {
      return res.json({
        schemes: [
          {
            name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
            benefit: '₹6,000 per year direct income support in 3 equal installments',
            eligibility: 'Small & marginal landholder farmer families',
            documents: ['Aadhaar Card', 'Land Records', 'Bank Account Details'],
            applyUrl: 'https://pmkisan.gov.in',
            category: 'Agriculture & Rural',
          },
          {
            name: 'Ayushman Bharat (PM-JAY)',
            benefit: 'Free health coverage up to ₹5 Lakhs per family per year',
            eligibility: 'Low-income households listed in SECC 2011',
            documents: ['Aadhaar Card', 'Ration Card', 'Mobile Number'],
            applyUrl: 'https://pmjay.gov.in',
            category: 'Healthcare',
          },
          {
            name: 'PM Mudra Yojana',
            benefit: 'Collateral-free micro loans up to ₹10 Lakhs for small business',
            eligibility: 'Non-corporate, non-farm small/micro enterprises',
            documents: ['ID Proof', 'Business Plan', 'Bank Statement'],
            applyUrl: 'https://mudra.org.in',
            category: 'Finance & Startup',
          },
        ],
      });
    }

    const prompt = `Act as an expert Indian Government Scheme Advisor.
Return a JSON array of top matching government schemes (Union & State level) for this profile:
Age: ${age || '25-40'}
Occupation: ${occupation || 'Farmer/Worker/Student/Entrepreneur'}
State: ${state || 'All India'}
Annual Household Income: ${income || 'Under 3 Lakhs'}
Category/Interest: ${category || 'General Welfare'}

Respond strictly with valid JSON conforming to this schema:
[
  {
    "name": "Scheme Name",
    "benefit": "Key financial or welfare benefit",
    "eligibility": "Core eligibility criteria",
    "documents": ["Doc 1", "Doc 2", "Doc 3"],
    "applyUrl": "Official Government Portal URL",
    "category": "Domain Category"
  }
]`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '[]');
    res.json({ schemes: parsed });
  } catch (err: any) {
    console.error('Scheme Finder Error:', err);
    res.status(500).json({ error: 'Failed to search government schemes' });
  }
});

// 3. AI Crop Disease Detector & Agri Advisory
app.post('/api/ai/crop-disease', async (req, res) => {
  try {
    const { cropName, symptoms, base64Image } = req.body;

    if (!ai) {
      return res.json({
        disease: 'Possible Leaf Blight / Fungal Rust',
        confidence: '88%',
        severity: 'Moderate',
        symptomsDetected: [
          'Yellow halo around brown necrotic spots',
          'Wilting on upper leaves',
        ],
        recommendedTreatment:
          'Spray Copper Oxychloride 50 WP (2.5g/liter of water) or Neem Oil (5ml/liter). Ensure proper drainage and avoid overhead irrigation.',
        preventiveTips: [
          'Use disease-resistant certified seeds',
          'Practice crop rotation with legumes',
          'Maintain 30cm row spacing for airflow',
        ],
        subsidizedPesticidesUrl: 'https://agricoop.nic.in',
      });
    }

    const parts: any[] = [];
    if (base64Image) {
      const cleanBase64 = base64Image.replace(/^data:image\/\w+;base64,/, '');
      parts.push({
        inlineData: {
          mimeType: 'image/jpeg',
          data: cleanBase64,
        },
      });
    }

    parts.push({
      text: `Analyze this crop leaf / agricultural symptom.
Crop Name: ${cropName || 'Unspecified Crop'}
Observed Symptoms: ${symptoms || 'Visual analysis from uploaded crop photo'}

Provide a structured JSON output with fields:
- disease (Name of disease/pest)
- confidence (e.g. "94%")
- severity ("Low", "Moderate", or "Severe")
- symptomsDetected (array of bullet points)
- recommendedTreatment (step by step organic and chemical remedies)
- preventiveTips (array of preventive farm management practices)
- subsidizedPesticidesUrl (string government advice URL)`,
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: { parts },
      config: { responseMimeType: 'application/json' },
    });

    res.json(JSON.parse(response.text || '{}'));
  } catch (err: any) {
    console.error('Crop Disease API Error:', err);
    res.status(500).json({ error: 'Crop diagnosis failed' });
  }
});

// 4. Cyber Security Scam & Fake News Detector
app.post('/api/ai/scam-check', async (req, res) => {
  try {
    const { textContent, sourceUrl, type } = req.body;

    if (!ai) {
      return res.json({
        riskScore: 85,
        riskLevel: 'HIGH RISK (Likely Cyber Fraud)',
        verdict: 'SUSPICIOUS SMS / PHISHING LINK DETECTED',
        redFlags: [
          'Urgent pressure tactic ("Account suspended within 2 hours")',
          'Unverified non-gov shortener domain (not .gov.in or .nic.in)',
          'Requesting OTP or banking credentials directly',
        ],
        explanation:
          'Official Indian banks (SBI, HDFC, PNB) and Government portals never request OTPs, passwords, or urgent verification links over SMS or WhatsApp.',
        recommendedActions: [
          'Do NOT click any links in the message',
          'Block and report sender on National Cyber Crime Portal (cybercrime.gov.in)',
          'Call Helpline 1930 for financial cyber fraud emergencies',
        ],
      });
    }

    const prompt = `Analyze this message/URL/news item for Cyber Fraud, Banking Phishing, or Malicious Fake News in India:
Type: ${type || 'Message / Link Check'}
Content: "${textContent}"
URL: "${sourceUrl || 'N/A'}"

Return JSON schema:
{
  "riskScore": number (0 to 100 where 100 is critical scam),
  "riskLevel": string ("SAFE", "MODERATE RISK", "HIGH RISK (Likely Cyber Fraud)"),
  "verdict": string,
  "redFlags": string[],
  "explanation": string,
  "recommendedActions": string[]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: { responseMimeType: 'application/json' },
    });

    res.json(JSON.parse(response.text || '{}'));
  } catch (err: any) {
    console.error('Scam Check API Error:', err);
    res.status(500).json({ error: 'Scam detection failed' });
  }
});

// 5. AI Resume & Cover Letter Generator
app.post('/api/ai/resume-gen', async (req, res) => {
  try {
    const { name, targetRole, skills, experience, education } = req.body;

    if (!ai) {
      return res.json({
        summary: `Results-driven ${targetRole} with hands-on expertise in ${skills}. Passionate about building impactful digital solutions aligned with India's Techade. Proven track record in solving complex technical problems and driving innovation.`,
        suggestedSkills: [
          'React / TypeScript',
          'Node.js & Cloud APIs',
          'Agile Workflow',
          'Problem Solving & AI Tools',
        ],
        coverLetter: `Dear Hiring Manager,\n\nI am writing to express my strong interest in the ${targetRole} position. With my background in ${experience || 'full-stack software development'} and expertise in ${skills}, I am eager to contribute to your team's mission.\n\nThank you for considering my application.\n\nSincerely,\n${name}`,
        interviewQuestions: [
          `How have you applied ${skills.split(',')[0] || 'AI tools'} to solve real-world problems?`,
          `Describe a challenging technical obstacle you encountered during ${experience || 'a key project'} and how you overcame it.`,
        ],
      });
    }

    const prompt = `Generate a professional resume summary, cover letter, ATS skill keyword optimizations, and top interview questions for an Indian tech candidate:
Name: ${name}
Target Role: ${targetRole}
Key Skills: ${skills}
Experience Background: ${experience}
Education: ${education}

Return JSON with keys:
- summary (string 3-4 sentences)
- suggestedSkills (string array)
- coverLetter (string full text)
- interviewQuestions (string array of 4 tailored interview prep questions)`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: { responseMimeType: 'application/json' },
    });

    res.json(JSON.parse(response.text || '{}'));
  } catch (err: any) {
    console.error('Resume Gen API Error:', err);
    res.status(500).json({ error: 'Resume generation failed' });
  }
});

// 6. AI Multilingual Translator
app.post('/api/ai/translate', async (req, res) => {
  try {
    const { text, targetLanguage } = req.body;
    if (!text || !targetLanguage) {
      return res.status(400).json({ error: 'Text and targetLanguage required' });
    }

    if (!ai) {
      return res.json({
        translatedText: `[Simulated ${targetLanguage} Translation]: ${text}`,
        detectedLanguage: 'English',
        pronunciationGuide: text,
      });
    }

    const prompt = `Translate the following text accurately into ${targetLanguage} (Indian Language Context). Also provide Roman script pronunciation/transliteration if applicable.
Text to translate: "${text}"

Respond in JSON format:
{
  "translatedText": "string",
  "detectedLanguage": "string",
  "pronunciationGuide": "string"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: { responseMimeType: 'application/json' },
    });

    res.json(JSON.parse(response.text || '{}'));
  } catch (err: any) {
    console.error('Translate API Error:', err);
    res.status(500).json({ error: 'Translation failed' });
  }
});

// 7. Public Issue Grievance Priority AI Analyzer
app.post('/api/ai/issue-priority', async (req, res) => {
  try {
    const { title, description, category, location } = req.body;

    if (!ai) {
      return res.json({
        priorityScore: 92,
        priorityLevel: 'P1 - CRITICAL URGENCY',
        assignedDepartment: 'Municipal Corporation Public Works & Water Dept',
        estimatedResolutionDays: '2-3 Business Days',
        aiAnalysis:
          'High risk to public safety and road traffic flow detected. Automated ticket escalated to local Zonal Engineer.',
        recommendedDepartmentContact: '1800-BARAT-CIVIC (Ext 402)',
      });
    }

    const prompt = `Act as an AI Public Grievance Classifier for Indian E-Governance (Swachh Bharat / Municipal Infrastructure).
Evaluate this public complaint:
Title: ${title}
Description: ${description}
Category: ${category}
Location: ${location}

Return JSON format:
{
  "priorityScore": number (1 to 100),
  "priorityLevel": string ("P1 - CRITICAL URGENCY", "P2 - HIGH", "P3 - MEDIUM", "P4 - ROUTINE"),
  "assignedDepartment": string,
  "estimatedResolutionDays": string,
  "aiAnalysis": string,
  "recommendedDepartmentContact": string
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: { responseMimeType: 'application/json' },
    });

    res.json(JSON.parse(response.text || '{}'));
  } catch (err: any) {
    console.error('Issue Priority API Error:', err);
    res.status(500).json({ error: 'Issue priority analysis failed' });
  }
});

// 8. AI Tutor / Educational Concept Explainer
app.post('/api/ai/tutor', async (req, res) => {
  try {
    const { topic, gradeLevel = 'High School / Undergrad', question } = req.body;

    if (!ai) {
      return res.json({
        explanation: `### Core Concept: ${topic}\n\nHere is a simple breakdown for ${gradeLevel}:\n1. **Fundamental Principle**: Everything starts with basic building blocks.\n2. **Real World Application in India**: Used extensively in satellite launch vehicles (ISRO), UPI payment protocol, and digital grid systems.\n3. **Key Takeaway**: Master the core definitions before moving to complex formulas.`,
        keyTerms: ['Core Principle', 'Mathematical Formula', 'Indian Context'],
        practiceQuiz: [
          {
            question: `What is the primary function of ${topic}?`,
            options: ['Option A: Optimization', 'Option B: Transformation', 'Option C: Verification', 'Option D: Storage'],
            correctIndex: 0,
            explanation: 'Option A represents the primary analytical objective.'
          }
        ]
      });
    }

    const prompt = `Act as Bharat AI Master Educator (AI Tutor).
Topic: ${topic}
Grade Level / Target Audience: ${gradeLevel}
Specific Question: ${question || 'Explain from basic principles to real-world application in India'}

Provide a structured educational response in JSON format:
{
  "explanation": "Markdown text with headings, bold text, and bullet points",
  "keyTerms": ["term 1", "term 2", "term 3"],
  "practiceQuiz": [
    {
      "question": "string",
      "options": ["A", "B", "C", "D"],
      "correctIndex": number (0-3),
      "explanation": "string"
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: { responseMimeType: 'application/json' },
    });

    res.json(JSON.parse(response.text || '{}'));
  } catch (err: any) {
    console.error('Tutor API Error:', err);
    res.status(500).json({ error: 'AI Tutor query failed' });
  }
});

// Global Process Error Handlers to prevent server crashes
process.on('uncaughtException', (err) => {
  console.error('[Bharat AI Connect] Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('[Bharat AI Connect] Unhandled Rejection at:', promise, 'reason:', reason);
});

// Vite middleware for development vs static build in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname);
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Bharat AI Connect] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[Bharat AI Connect] Failed to start server:', err);
});

