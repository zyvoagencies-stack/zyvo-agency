const system = [
  { num: '01', title: 'Position', desc: 'Clarify what your brand should be known for and how it should sound online.' },
  { num: '02', title: 'Package', desc: 'Turn ideas into repeatable content formats that are easier to recognize and produce.' },
  { num: '03', title: 'Publish', desc: 'Maintain a reliable rhythm so your audience knows your brand is active.' },
  { num: '04', title: 'Measure', desc: 'Track meaningful signals such as reach, engagement, retention and actions.' },
  { num: '05', title: 'Improve', desc: 'Keep the winners, learn from the misses and continuously refine your content.' },
];

export default function System() {
  return (
    <section className="section">
      <div className="container-x split">
        <div className="sticky-title reveal">
          <small>03 / THE ZYVO SYSTEM</small>
          <h2>
            More than
            <br />
            posting.
          </h2>
          <p>
            Great social media isn't about filling a calendar. It's about connecting the
            right message, creative and audience at the right time.
          </p>
          <a className="text-link" href="#contact">
            Build your system ↗
          </a>
        </div>
        <div className="system-list">
          {system.map((s) => (
            <article key={s.num}>
              <span>{s.num}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
