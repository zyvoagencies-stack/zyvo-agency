const team = [
  { initials: 'AM', name: 'Arunesh Muthamizh', role: 'Strategy • Creative • Growth' },
  { initials: 'SK', name: 'Sivakarthikeyan', role: 'Creative • Content • Media' },
  { initials: 'MK', name: 'Monish Kumar', role: 'Content • Digital • Operations' },
  { initials: 'GA', name: 'Gokul Anand', role: 'Creative • Marketing • Growth' },
];

export default function Team() {
  return (
    <section className="team section" id="team">
      <div className="container-x">
        <div className="section-heading reveal">
          <div>
            <small>07 / THE FOUNDING TEAM</small>
            <h2>
              Meet the people
              <br />
              behind <em>ZYVO.</em>
            </h2>
          </div>
          <p>
            Four minds, one direction: building a creative agency that helps brands
            communicate better, look sharper and grow digitally.
          </p>
        </div>
        <div className="team-grid">
          {team.map((m) => (
            <article key={m.initials}>
              <div className="avatar">{m.initials}</div>
              <small>FOUNDING TEAM</small>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
