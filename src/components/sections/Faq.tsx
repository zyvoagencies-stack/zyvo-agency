import { useState } from 'react';

const faqs = [
  {
    q: 'Is ad spend included?',
    a: "No. The ZYVO service fee is separate from advertising spend paid to platforms such as Meta or Google.",
  },
  {
    q: 'Can I customize a package?',
    a: 'Yes. We can build a custom plan based on your platforms, content volume, industry and goals.',
  },
  {
    q: 'Do you create the content too?',
    a: 'Yes. Depending on the package, content can include graphics, carousels, reels, short-form edits and agreed production sessions.',
  },
  {
    q: 'How do approvals work?',
    a: 'We can use a shared content calendar and approval workflow before publishing, based on your preferred process.',
  },
  {
    q: 'How do we start?',
    a: "Send your business details and goals. We'll recommend the best-fit package and next steps.",
  },
];

function FaqItem({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen ?? false);
  return (
    <div style={{ borderBottom: '1px solid var(--line)', padding: '22px 0' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: '17px',
          fontWeight: 600,
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          width: '100%',
          background: 'none',
          border: 'none',
          color: 'var(--text)',
          padding: 0,
          textAlign: 'left',
        }}
      >
        {q}
        <span
          style={{
            fontSize: '22px',
            color: 'var(--accent)',
            fontWeight: 400,
            transition: 'transform 0.3s',
            transform: open ? 'rotate(45deg)' : 'rotate(0)',
            flexShrink: 0,
          }}
        >
          +
        </span>
      </button>
      {open && (
        <p
          style={{
            color: 'var(--muted)',
            fontSize: '14px',
            lineHeight: 1.6,
            margin: '12px 0 0',
          }}
        >
          {a}
        </p>
      )}
    </div>
  );
}

export default function Faq() {
  return (
    <section className="faq section" id="faq">
      <div className="container-x faq-grid">
        <div>
          <small>08 / FAQ</small>
          <h2>
            Good to
            <br />
            <em>know.</em>
          </h2>
        </div>
        <div>
          {faqs.map((f, i) => (
            <FaqItem key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
