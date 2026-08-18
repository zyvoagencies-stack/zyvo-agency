import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Check, Loader2, AlertCircle } from 'lucide-react';

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    business: '',
    plan: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    const { error } = await supabase.from('leads').insert({
      name: form.name,
      email: form.email,
      business: form.business || null,
      plan: form.plan || null,
      message: form.message || null,
    });

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again.');
      return;
    }

    setStatus('success');
    setForm({ name: '', email: '', business: '', plan: '', message: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 relative">
      <input
        required
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Your name"
        className="form-field"
      />
      <input
        required
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email address"
        className="form-field"
      />
      <input
        name="business"
        value={form.business}
        onChange={handleChange}
        placeholder="Business / brand name"
        className="form-field"
      />
      <select
        name="plan"
        value={form.plan}
        onChange={handleChange}
        className="form-field"
      >
        <option value="">Interested in...</option>
        <option value="ZYVO Start">ZYVO Start</option>
        <option value="ZYVO Grow">ZYVO Grow</option>
        <option value="ZYVO Scale">ZYVO Scale</option>
        <option value="Custom Plan">Custom Plan</option>
      </select>
      <textarea
        name="message"
        rows={4}
        value={form.message}
        onChange={handleChange}
        placeholder="Tell us briefly about your goals"
        className="form-field"
      />

      {status === 'success' && (
        <div className="form-success">
          <Check size={18} />
          Thanks! We received your enquiry and will be in touch soon.
        </div>
      )}
      {status === 'error' && (
        <div className="form-error">
          <AlertCircle size={18} className="shrink-0" />
          {errorMsg}
        </div>
      )}

      <button type="submit" disabled={status === 'loading'} className="btn primary">
        {status === 'loading' ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>Send Enquiry ↗</>
        )}
      </button>
    </form>
  );
}
