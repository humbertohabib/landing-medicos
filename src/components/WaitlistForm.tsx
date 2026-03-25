import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { joinWaitlist } from '../lib/api';

type WaitlistFormProps = {
  onSuccess?: (count: number) => void;
};

export function WaitlistForm({ onSuccess }: WaitlistFormProps) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [consent, setConsent] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!consent) {
      setFeedback('Você precisa aceitar o uso dos dados para entrar na waitlist.');
      return;
    }

    setLoading(true);
    setFeedback('');

    try {
      const result = await joinWaitlist({ name, email, specialty, consent });
      onSuccess?.(result.count);
      navigate('/obrigado', {
        state: {
          name,
          specialty
        }
      });
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'Falha ao realizar cadastro.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="waitlist-form card-panel" onSubmit={handleSubmit} noValidate>
      <label>
        Nome completo
        <input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Dra. Ana Lima" />
      </label>
      <label>
        E-mail
        <input
          required
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="ana@clinicafuturo.com.br"
        />
      </label>
      <label>
        Especialidade
        <input
          required
          value={specialty}
          onChange={(event) => setSpecialty(event.target.value)}
          placeholder="Cardiologia"
        />
      </label>
      <label className="checkbox-field">
        <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} />
        <span>Autorizo contato sobre o lançamento e novidades da plataforma.</span>
      </label>
      <button type="submit" className="button button--primary" disabled={loading}>
        {loading ? 'Enviando...' : 'Entrar na lista de espera'}
      </button>
      {feedback ? <p className="form-feedback">{feedback}</p> : null}
    </form>
  );
}
