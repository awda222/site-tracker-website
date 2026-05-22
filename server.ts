import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  
  // Use Helmet for security headers, disabling CSP which can block Vite HMR
  app.use(helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  }));
  
  app.use(express.json({ limit: '50mb' }));

  // Global basic rate limiter for all API routes
  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: { error: 'Too many requests from this IP, please try again later.' }
  });
  
  // Stricter rate limiter for registration endpoint to prevent abuse
  const registerLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 5, // 5 registrations per hour per IP
    message: { error: 'Too many account registrations from this IP, please try again after an hour.' }
  });

  app.use('/api/', apiLimiter);

  // Secure Registration Endpoint
  app.post('/api/register', registerLimiter, async (req, res) => {
    try {
      const { email, password, company } = req.body;
      
      // Basic Backend Validation
      if (!email || !email.includes('@') || email.length > 255) {
        return res.status(400).json({ error: 'Invalid email address provided.' });
      }
      if (!password || password.length < 8) {
        return res.status(400).json({ error: 'Password must be at least 8 characters long.' });
      }
      if (!company || company.trim().length === 0) {
        return res.status(400).json({ error: 'Company name is required.' });
      }

      // Simulate a secure backend saving logic (e.g., bcrypt hashing, db insert)
      // await db.users.insert({ email, hash: await bcrypt.hash(password, 10), company });
      
      console.log(`[BACKEND] Secure Registration Received for: ${email}, Company: ${company}`);
      
      // Small artificial delay to deter timing attacks slightly and simulate db write
      await new Promise(r => setTimeout(r, 600));

      res.status(201).json({ success: true, message: 'Account securely registered. Validation passed.' });
    } catch (err: any) {
      console.error('Registration API error:', err);
      res.status(500).json({ error: 'Internal server error during registration.' });
    }
  });

  // API to handle AI construction intelligent analytics and queries
  app.post('/api/gemini/generate', async (req, res) => {
    try {
      const { prompt, model = 'gemini-3.5-flash', config = {} } = req.body;
      
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ 
          error: 'GEMINI_API_KEY is not configured in the secrets dashboard.' 
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          temperature: 0.2,
          ...config
        },
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error('Gemini API error:', error);
      res.status(500).json({ error: error.message || 'Error occurred while contacting Gemini AI.' });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    console.log('Starting Vite in middleware mode...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    console.log('Running in production mode...');
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (req, res) => {
        res.sendFile(path.resolve(distPath, 'index.html'));
      });
    } else {
      app.get('*', (req, res) => {
        res.status(404).send('Static build files not found. Please run npm run build.');
      });
    }
  }

  const port = parseInt(process.env.PORT || '3000', 10);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server is running at http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
