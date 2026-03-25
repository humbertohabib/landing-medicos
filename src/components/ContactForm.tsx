import { FormEvent, useState } from 'react';
import { sendContact } from '../lib/api';

const initialState = {
  name: '',
  email: '',
  clinic: '',
  message: ''
};

export function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<string>('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      await sendContact(form);
      setStatus('Mensagem enviada com sucesso. Nossa equipe entrará em contato.');
      setForm(initialState);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Não foi possível enviar a mensagem.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="contact-form card-panel" onSubmit={handleSubmit}>
      <label>
        Nome
        <input
          required
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          placeholder="Dr. João Silva"
        />
      </label>
      <label>
        E-mail profissional
        <input
          required
          type="email"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          placeholder="voce@clinica.com.br"
        />
      </label>
      <label>
        Clínica ou operação
        <input
          value={form.clinic}
          onChange={(event) => setForm({ ...form, clinic: event.target.value })}
          placeholder="Clínica Horizonte"
        />
      </label>
      <label>
        Mensagem
        <textarea
          required
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          placeholder="Conte um pouco sobre sua operação e objetivos."
        />
      </label>
      <button type="submit" className="button button--primary" disabled={loading}>
        {loading ? 'Enviando...' : 'Solicitar demonstração'}
      </button>
      {status ? <p className="form-feedback">{status}</p> : null}
    </form>
  );
}
