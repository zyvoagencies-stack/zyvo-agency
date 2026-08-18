const services = [
  {
    num: '01',
    icon: '◎',
    title: 'Instagram & Facebook Management',
    desc: 'Keep your profiles active, consistent and professionally managed with a clear monthly direction.',
    items: ['Profile management', 'Publishing & scheduling', 'Community support'],
  },
  {
    num: '02',
    icon: '✦',
    title: 'Social Media Strategy',
    desc: 'A content system based on your audience, positioning, competitors, offers and business objectives.',
    items: ['Content pillars', 'Monthly calendar', 'Platform strategy'],
  },
  {
    num: '03',
    icon: '▱',
    title: 'Branded Posts & Carousels',
    desc: 'Creative that gives your brand a recognizable visual language across every feed touchpoint.',
    items: ['Static posts', 'Carousels', 'Campaign creatives'],
  },
  {
    num: '04',
    icon: '▶',
    title: 'Reels & Short-Form Videos',
    desc: 'Scroll-stopping short-form content designed around hooks, storytelling and retention.',
    items: ['Reel concepts', 'Editing', 'Hook direction'],
  },
  {
    num: '05',
    icon: 'Aa',
    title: 'Captions & Hashtag Strategy',
    desc: 'Copy and discoverability support that gives every piece of content a clear purpose and CTA.',
    items: ['Captions', 'CTAs', 'Hashtag research'],
  },
  {
    num: '06',
    icon: '↗',
    title: 'Analytics & Optimization',
    desc: 'We review performance and use what the data tells us to make the next content cycle stronger.',
    items: ['Monthly reports', 'Insights', 'Growth recommendations'],
  },
];

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container-x">
        <div className="section-heading reveal">
          <div>
            <small>01 / WHAT WE DO</small>
            <h2>
              Everything your
              <br />
              <em>social needs.</em>
            </h2>
          </div>
          <p>
            One complete system for strategy, content, publishing and performance. We
            make your social presence feel intentional — not random.
          </p>
        </div>
        <div className="service-grid">
          {services.map((s) => (
            <article key={s.num} className="service-card reveal">
              <span className="num">{s.num}</span>
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul>
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
