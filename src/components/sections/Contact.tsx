import ContactForm from '@/components/ContactForm';

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container-x contact-box">
        <div>
          <small>09 / LET'S BUILD</small>
          <h2>
            Your brand deserves
            <br />
            more than <em>another post.</em>
          </h2>
          <p>
            Tell us what you're building and what you want social media to achieve.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
