const steps = [
  { num: '01', title: 'Discover', desc: 'We understand your business, audience, competitors, offers and goals.' },
  { num: '02', title: 'Plan', desc: 'We create content pillars, monthly themes, posting direction and campaign ideas.' },
  { num: '03', title: 'Create', desc: 'We produce branded posts, carousels, reels, captions and creative assets.' },
  { num: '04', title: 'Publish', desc: 'Content is scheduled and published consistently across the agreed platforms.' },
  { num: '05', title: 'Grow', desc: 'We review performance, learn what works and improve the next cycle.' },
];

export default function Process() {
  return (
    <section className="dark section" id="process">
      <div className="container-x">
        <div className="center-heading reveal">
          <small>02 / OUR PROCESS</small>
          <h2>
            From idea to <em>impact.</em>
          </h2>
          <p>A simple five-step system designed to keep your brand moving.</p>
        </div>
        <div className="process-grid">
          {steps.map((s) => (
            <div key={s.num} className="step reveal">
              <span>{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
