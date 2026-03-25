export type ContactPayload = {
  name: string;
  email: string;
  clinic: string;
  message: string;
};

export type WaitlistPayload = {
  name: string;
  email: string;
  specialty: string;
  consent: boolean;
};

export async function getStats() {
  const response = await fetch('/api/stats');

  if (!response.ok) {
    throw new Error('Não foi possível carregar os indicadores.');
  }

  return response.json() as Promise<{ waitlistCount: number }>;
}

export async function sendContact(payload: ContactPayload) {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Falha ao enviar mensagem.');
  }

  return data;
}

export async function joinWaitlist(payload: WaitlistPayload) {
  const response = await fetch('/api/waitlist', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Falha ao entrar na waitlist.');
  }

  return data as { message: string; count: number };
}
