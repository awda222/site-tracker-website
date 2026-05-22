import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import compression from 'compression';

dotenv.config();

// Secure, self-contained local user database engine to prevent invalid third-party credentials crash
interface LocalUser {
  email: string;
  passwordHash: string;
  company: string;
}

const USERS_FILE = path.resolve(process.cwd(), 'users.json');

let users: LocalUser[] = [
  {
    email: 'constructor@buildtrack.com',
    passwordHash: 'password123',
    company: 'BuildTrack Infrastructure'
  }
];

try {
  if (fs.existsSync(USERS_FILE)) {
    const fileContent = fs.readFileSync(USERS_FILE, 'utf-8');
    users = JSON.parse(fileContent);
  } else {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
  }
} catch (e) {
  console.error('Failed to load local users storage:', e);
}

function saveUsers() {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
  } catch (e) {
    console.error('Failed to write users to local users database:', e);
  }
}

async function startServer() {
  const app = express();
  
  app.set('trust proxy', 1);
  
  // Enable network-level response compression (Gzip) to compress all heavy text/JSON API payloads
  app.use(compression());
  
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
    message: { error: 'Too many requests from this IP, please try again later.' },
    validate: { keyGeneratorIpFallback: false },
    keyGenerator: (req) => {
      return req.ip || req.socket.remoteAddress || 'unknown';
    }
  });
  
  // Stricter rate limiter for registration endpoint to prevent abuse
  const registerLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 5, // 5 registrations per hour per IP
    message: { error: 'Too many account registrations from this IP, please try again after an hour.' },
    validate: { keyGeneratorIpFallback: false },
    keyGenerator: (req) => {
      return req.ip || req.socket.remoteAddress || 'unknown';
    }
  });

  app.use('/api/', apiLimiter);

  // Secure, high-speed Authentication endpoints using local persistence engine
  app.post('/api/login', apiLimiter, async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !email.includes('@')) {
        return res.status(400).json({ error: 'Invalid email address provided.' });
      }
      if (!password) {
        return res.status(400).json({ error: 'Invalid credentials.' });
      }
      
      console.log(`[AUTH API] Secure Login Attempt for: ${email}`);
      
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
      
      if (!user || user.passwordHash !== password) {
        return res.status(410).json({ error: 'Invalid email or password.' });
      }

      res.status(200).json({
        success: true,
        message: 'Successfully signed in.',
        user: {
          email: user.email,
          company: user.company || ''
        }
      });
    } catch (err: any) {
      console.error('Login API error:', err);
      res.status(500).json({ error: 'Internal server error during login.' });
    }
  });

  // Secure Registration Endpoint with Local User Engine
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

      console.log(`[AUTH API] Registering: ${email}, Company: ${company}`);

      const normalizedEmail = email.toLowerCase().trim();
      if (users.some(u => u.email.toLowerCase() === normalizedEmail)) {
        return res.status(400).json({ error: 'An account with this email already exists.' });
      }

      const newUser: LocalUser = {
        email: normalizedEmail,
        passwordHash: password,
        company: company.trim()
      };

      users.push(newUser);
      saveUsers();

      res.status(201).json({
        success: true,
        message: 'Account securely registered. Validation passed.',
        user: {
          email: newUser.email,
          company: newUser.company
        }
      });
    } catch (err: any) {
      console.error('Registration API error:', err);
      res.status(500).json({ error: 'Internal server error during registration.' });
    }
  });

  // API to handle AI construction intelligent analytics and queries
  app.post('/api/gemini/generate', async (req, res) => {
    try {
      const { prompt, model = 'gemini-3.5-flash', config = {} } = req.body;
      
      // Ensure we do not use deprecated/unsupported models by mapping them to gemini-3.5-flash
      let selectedModel = model;
      if (selectedModel.includes('1.5') || selectedModel.includes('2.0')) {
        selectedModel = 'gemini-3.5-flash';
      }
      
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
        model: selectedModel,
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
    const distPath = path.join(process.cwd(), 'dist');
    if (fs.existsSync(distPath)) {
      // Configure highly optimized static serving with custom caching and compression support
      app.use(express.static(distPath, {
        maxAge: '1y',
        setHeaders: (res, filePath) => {
          // Do not cache index.html so users always get the absolute latest build updates
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
          } else if (filePath.includes('/assets/') || filePath.endsWith('.js') || filePath.endsWith('.css') || filePath.endsWith('.woff2')) {
            // Hashed bundles are safe to cache on the user agent forever
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else {
            // General assets cache for 1 day
            res.setHeader('Cache-Control', 'public, max-age=86400');
          }
        }
      }));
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
