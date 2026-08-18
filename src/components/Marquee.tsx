export default function Marquee() {
  const items = ['STRATEGY', 'CONTENT CREATION', 'SOCIAL MEDIA', 'DIGITAL GROWTH', 'BRAND BUILDING'];
  return (
    <section className="marquee">
      <div className="marquee-track">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span key={i}>
            {item} <b>✦</b>{' '}
          </span>
        ))}
      </div>
    </section>
  );
}
