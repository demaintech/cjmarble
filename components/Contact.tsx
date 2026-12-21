const whatsappNumber = "2348000000000";

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-head">
          <span className="eyebrow">Start a conversation</span>
          <h2 id="contact-title">
            Let’s find the right stone <em>for your space.</em>
          </h2>
          <p>
            Tell us what you have in mind. We’ll help you explore the materials
            and next steps for your project.
          </p>
        </div>

        <div className="contact-info-grid">
          <article className="contact-info">
            <span className="contact-mark" aria-hidden="true">A</span>
            <span className="contact-label">Address</span>
            <address className="contact-value">36, Tv Road, opposite Mouka foam, after Uwa market, Beinn city, Edo state.</address>
            {/* <span className="contact-note">Update with your showroom address</span> */}
          </article>

          <a
            className="contact-info contact-link whatsapp-link"
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-mark" aria-hidden="true">W</span>
            <span className="contact-label">WhatsApp</span>
            <span className="contact-value">08133164372</span>
            {/* <span className="contact-note">Replace with your WhatsApp number</span> */}
          </a>

          <a className="contact-info contact-link" href="tel:+2348000000000">
            <span className="contact-mark" aria-hidden="true">01</span>
            <span className="contact-label">Call us</span>
            <span className="contact-value">09053602898</span>
            {/* <span className="contact-note">Replace with your first phone number</span> */}
          </a>

          <a className="contact-info contact-link" href="tel:+2348010000000">
            <span className="contact-mark" aria-hidden="true">02</span>
            <span className="contact-label">Call us</span>
            <span className="contact-value">08145325141</span>
            {/* <span className="contact-note">Replace with your second phone number</span> */}
          </a>
        </div>
      </div>
    </section>
  );
}