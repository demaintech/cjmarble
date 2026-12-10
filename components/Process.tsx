export default function Process() {
  return (
    <section className="process" id="process">
      <div className="container">
        <div className="sec-head">
          <div>
            <span className="eyebrow">How we work</span>
            <h2>
              See something you like?
              <br />
              <em>Let us know!</em>
            </h2>
          </div>
          {/* <p className="side">
            If you see a stone you love, or have something in mind, just reach out to us. Message us directly and we’ll help you bring your vision to life. Once you contact us, we’ll guide you through the rest — from selection to installation.
          </p> */}
        </div>
        <div className="cta-box" style={{ textAlign: 'center', marginTop: '2rem' }}>
          <a href="#contact" className="btn btn-primary">
            Message us to get started
          </a>
        </div>
      </div>
    </section>
  );
}
