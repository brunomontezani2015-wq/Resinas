import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import { createServer as createViteServer } from 'vite';
import path from 'path';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Initialize SQLite Database
  const db = new Database('app.db');

  // Create tables
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      email TEXT PRIMARY KEY,
      purchase_date TEXT,
      access_status TEXT DEFAULT 'active'
    )
  `);

  // ============================================================================
  // WEBHOOK (Simulação do endpoint PHP solicitado)
  // Recebe dados da Wiapy e libera acesso vitalício
  // ============================================================================
  app.post('/api/webhook', (req, res) => {
    const { email, status, created_at } = req.body;
    
    // Verifica se a compra foi aprovada
    if (status !== 'approved') {
      return res.json({ message: 'Ignorado: Compra não aprovada' });
    }

    if (!email) {
      return res.status(400).json({ error: 'E-mail é obrigatório' });
    }

    const purchaseDate = created_at || new Date().toISOString();

    // Insere ou atualiza o usuário (Acesso Vitalício)
    const stmt = db.prepare(`
      INSERT INTO users (email, purchase_date, access_status)
      VALUES (?, ?, 'active')
      ON CONFLICT(email) DO UPDATE SET 
        purchase_date = excluded.purchase_date, 
        access_status = 'active'
    `);
    
    try {
      stmt.run(email, purchaseDate);
      res.json({ success: true, message: 'Usuário registrado/atualizado com sucesso' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Erro ao salvar no banco de dados' });
    }
  });

  // ============================================================================
  // LOGIN (Apenas E-mail)
  // ============================================================================
  app.post('/api/login', (req, res) => {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({ error: 'E-mail é obrigatório' });
    }

    const user = db.prepare('SELECT * FROM users WHERE email = ? AND access_status = "active"').get(email);
    
    if (user) {
      res.json({ success: true, user });
    } else {
      res.status(401).json({ error: 'Acesso negado. E-mail não encontrado ou inativo.' });
    }
  });

  // ============================================================================
  // AÇÃO (Sem limite)
  // ============================================================================
  app.post('/api/action', (req, res) => {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({ error: 'E-mail é obrigatório' });
    }

    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    
    if (!user) {
      return res.status(401).json({ error: 'Não autorizado' });
    }

    res.json({ 
      success: true, 
      message: 'Ação realizada com sucesso!' 
    });
  });

  // ============================================================================
  // VITE MIDDLEWARE (Para rodar o frontend React junto com a API)
  // ============================================================================
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
