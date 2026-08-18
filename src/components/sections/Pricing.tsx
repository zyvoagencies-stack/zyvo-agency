const plans = [
  {
    name: 'ZYVO START',
    price: '₹7,999',
    desc: 'For businesses getting started online.',
    items: ['12 static posts', '4 reels', 'Monthly content calendar', 'Captions & hashtags', 'Basic performance report'],
    featured: false,
    btn: 'Choose Start →',
  },
  {
    name: 'ZYVO GROW',
    price: '₹14,999',
    desc: 'For brands ready to build a strong presence.',
    items: ['12 static posts', '8 reels', 'Full social management', 'Content strategy', 'Monthly performance review', 'Growth recommendations'],
    featured: true,
    btn: 'Choose Grow →',
  },
  {
    name: 'ZYVO SCALE',
    price: '₹24,999',
    desc: 'For businesses focused on aggressive digital growth.',
    items: ['16 static posts', '12 reels', 'Full social management', 'Meta Ads management', 'Lead generation strategy', 'Monthly strategy call'],
    featured: false,
    btn: 'Choose Scale →',
  },
];

export default function Pricing() {
  return (
    <section className="pricing section" id="pricing">
      <div className="container-x">
        <div className="center-heading reveal">
          <small>05 / PACKAGES</small>
          <h2>
            Choose your <em>growth level.</em>
          </h2>
          <p>Clear starting packages. Ad spend and third-party production costs are separate.</p>
        </div>
        <div className="price-grid">
          {plans.map((p) => (
            <article key={p.name} className={`price-card ${p.featured ? 'featured' : ''}`}>
              {p.featured && <span className="popular">MOST POPULAR</span>}
              <small>{p.name}</small>
              <h3>
                {p.price} <i>/ month</i>
              </h3>
              <p>{p.desc}</p>
              <ul>
                {p.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a href="#contact" className={`price-btn ${p.featured ? 'fill' : ''}`}>
                {p.btn}
              </a>
            </article>
          ))}
        </div>
        <div className="custom-plan">
          <b>Need a different mix?</b> Custom plans are available for larger brands,
          campaigns and special production requirements.{' '}
          <a href="#contact">Talk to ZYVO →</a>
        </div>
      </div>
    </section>
  );
}
