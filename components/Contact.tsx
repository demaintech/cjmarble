const WHATSAPP_URL = "https://wa.me/2348133164372";

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.8-.7-1.4-1.6-1.6-1.9-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.6-1.5-.8-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4 0 1.4 1 2.8 1.2 3 .1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 2-1.4.2-.6.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3z" />
    <path d="M12 2a10 10 0 0 0-8.6 15l-1.4 5 5.2-1.4A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20z" />
  </svg>
);

const PinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const TILES = [
  {
    cls: "wa",
    href: WHATSAPP_URL,
    external: true,
    icon: <WhatsAppIcon />,
    lab: "WhatsApp",
    val: "0813 316 4372",
    sub: "Fastest reply",
  },
  {
    cls: "",
    href: "tel:+2349053602898",
    icon: <PhoneIcon />,
    lab: "Phone · Line 1",
    val: "0905 360 2898",
    sub: "Calls & enquiries",
  },
  {
    cls: "",
    href: "tel:+2348145325141",
    icon: <PhoneIcon />,
    lab: "Phone · Line 2",
    val: "0814 532 5141",
    sub: "Orders & delivery",
  },
  // {
  //   cls: "",
  //   href: undefined as string | undefined,
  //   icon: <PinIcon />,
  //   lab: "Yard & Workshop",
  //   val: "Lagos · Abuja · PH",
  //   sub: "Visits by appointment",
  // },
];

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-panel">
          <div className="contact-head">
            <span className="eyebrow center">Let&apos;s make room for good living</span>
            <h2>
              Have something <em>in mind?</em>
            </h2>
            <p>
              Send us a message, a sketch, or just a phone number. We reply on
              WhatsApp within the hour during work hours — and we are happy to
              come measure your space at no cost within Lagos and Abuja.
            </p>
          </div>

          <div className="contact-tiles">
            {TILES.map((t) => {
              const inner = (
                <>
                  <div className="ic">{t.icon}</div>
                  <div className="lab">{t.lab}</div>
                  <div className="val">{t.val}</div>
                  <div className="sub">{t.sub}</div>
                </>
              );
              return t.href ? (
                <a
                  key={t.lab}
                  className={`ctile ${t.cls}`}
                  href={t.href}
                  {...(t.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {inner}
                </a>
              ) : (
                <div key={t.lab} className={`ctile ${t.cls}`}>
                  {inner}
                </div>
              );
            })}
          </div>

          <div className="contact-cta-row">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Start a WhatsApp chat <span className="arr">↗</span>
            </a>
            <a href="tel:+2349053602898" className="btn btn-outline">
              Call the studio <span className="arr">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
