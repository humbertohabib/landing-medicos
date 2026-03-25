import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const port = Number(process.env.PORT || 10000);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDir = path.resolve(__dirname, '../client');

const memoryDb = {
  waitlist: [
    {
      id: 1,
      name: 'Dra. Camila Freitas',
      email: 'camila@exemplo.com.br',
      specialty: 'Cardiologia',
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      name: 'Dr. Rafael Mota',
      email: 'rafael@exemplo.com.br',
      specialty: 'Ortopedia',
      createdAt: new Date().toISOString()
    }
  ],
  contacts: []
};

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/stats', (_req, res) => {
  res.json({
    waitlistCount: memoryDb.waitlist.length
  });
});

app.post('/api/waitlist', async (req, res) => {
  const { name, email, specialty, consent } = req.body ?? {};

  if (!name || !email || !specialty || !consent) {
    return res.status(400).json({
      message: 'Preencha nome, e-mail, especialidade e aceite os termos.'
    });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const alreadyExists = memoryDb.waitlist.some((lead) => lead.email === normalizedEmail);

  if (alreadyExists) {
    return res.status(409).json({
      message: 'Este e-mail já está cadastrado na waitlist.'
    });
  }

  const lead = {
    id: memoryDb.waitlist.length + 1,
    name: String(name).trim(),
    email: normalizedEmail,
    specialty: String(specialty).trim(),
    consent: Boolean(consent),
    createdAt: new Date().toISOString()
  };

  memoryDb.waitlist.push(lead);

  await forwardToWebhook('waitlist', lead);

  return res.status(201).json({
    message: 'Cadastro realizado com sucesso.',
    count: memoryDb.waitlist.length
  });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, clinic, message } = req.body ?? {};

  if (!name || !email || !message) {
    return res.status(400).json({
      message: 'Preencha nome, e-mail e mensagem para continuar.'
    });
  }

  const payload = {
    id: memoryDb.contacts.length + 1,
    name: String(name).trim(),
    email: String(email).trim().toLowerCase(),
    clinic: String(clinic ?? '').trim(),
    message: String(message).trim(),
    createdAt: new Date().toISOString()
  };

  memoryDb.contacts.push(payload);
  await forwardToWebhook('contact', payload);

  return res.status(201).json({
    message: 'Mensagem enviada com sucesso.'
  });
});

app.use(express.static(clientDir));

app.get('*', (_req, res) => {
  res.sendFile(path.join(clientDir, 'index.html'));
});

app.listen(port, () => {
  console.log(`Servidor iniciado na porta ${port}`);
});

async function forwardToWebhook(type, payload) {
  const webhookUrl = process.env.EMAIL_MARKETING_WEBHOOK_URL;

  if (!webhookUrl) {
    return;
  }

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ type, payload })
    });
  } catch (error) {
    console.error('Falha ao enviar dados para o webhook:', error);
  }
}
