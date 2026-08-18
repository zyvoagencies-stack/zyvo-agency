const audience = [
  { num: '01', title: 'Local Businesses', desc: 'Become visible in your market.' },
  { num: '02', title: 'Startups', desc: 'Build credibility from day one.' },
  { num: '03', title: 'Personal Brands', desc: 'Turn expertise into content.' },
  { num: '04', title: 'Restaurants', desc: 'Make people hungry to visit.' },
  { num: '05', title: 'Real Estate', desc: 'Show properties with impact.' },
  { num: '06', title: 'Fashion Brands', desc: 'Create a recognizable aesthetic.' },
  { num: '07', title: 'E-commerce', desc: 'Turn attention into product interest.' },
  { num: '08', title: 'Creators', desc: 'Build a consistent personal presence.' },
];

export default function Audience() {
  return (
    <section className="audience section">
      <div className="container-x">
        <div className="section-heading reveal">
          <div>
            <small>04 / PERFECT FOR</small>
            <h2>
              Built for brands
              <br />
              with <em>something to say.</em>
            </h2>
          </div>
          <p>
            Whether you're launching, rebuilding or scaling, ZYVO adapts the content
            system to your business and audience.
          </p>
        </div>
        <div className="audience-grid">
          {audience.map((a) => (
            <div key={a.num}>
              <b>{a.num}</b>
              <strong>{a.title}</strong>
              <span>{a.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
