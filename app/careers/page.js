export const metadata = {
  title: 'Careers | Quantorule',
  description: 'Learn about the Quantorule engineering culture and submit a general application.',
};

export default function Careers() {
  return (
    <main>
      <section className="hero service-hero">
        <div className="page-width hero-content-service">
          <h1>Careers at Quantorule</h1>
          <p>Build dependable technology with a team that values clear thinking, disciplined engineering, and practical collaboration.</p>
        </div>
      </section>

      <section className="section">
        <div className="page-width">
          <div className="company-section-split">
            <div>
              <p className="section-kicker">Working at Quantorule</p>
              <h2>Meaningful work, thoughtful collaboration</h2>
              <p>We focus on understanding real operating problems, choosing appropriate solutions, and delivering work that can be maintained. Our culture emphasizes ownership, direct communication, and continuous improvement.</p>
            </div>
            <div className="company-points">
              <div><strong>Engineering discipline</strong><p>Clear specifications, reviewed code, reliable testing, and documented technical decisions.</p></div>
              <div><strong>Professional development</strong><p>Learning opportunities are encouraged through practical project experience, technical review, and focused training.</p></div>
              <div><strong>Shared accountability</strong><p>We communicate openly about priorities, risks, progress, and tradeoffs.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="page-width">
          <p className="section-kicker">Current opportunities</p>
          <h2>Open positions</h2>
          <p style={{ color: 'var(--muted)', maxWidth: '680px', lineHeight: '1.7' }}>There are no verified vacancies published at this time. You may submit a general application for future consideration.</p>
          <form action="mailto:info@quantorule.com" method="post" encType="text/plain" style={{ maxWidth: '760px', marginTop: '32px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <label>Full name *<input name="name" required style={{ display: 'block', width: '100%', marginTop: '8px', padding: '12px', border: '1px solid var(--line)' }} /></label>
              <label>Email *<input name="email" type="email" required style={{ display: 'block', width: '100%', marginTop: '8px', padding: '12px', border: '1px solid var(--line)' }} /></label>
            </div>
            <label style={{ display: 'block', marginTop: '20px' }}>Area of expertise *
              <select name="area" required style={{ display: 'block', width: '100%', marginTop: '8px', padding: '12px', border: '1px solid var(--line)', background: 'white' }}>
                <option value="">Select an area</option>
                <option>Software Engineering</option><option>Cloud and Infrastructure</option><option>Data and Analytics</option><option>IT Consulting</option><option>Security</option><option>Other</option>
              </select>
            </label>
            <label style={{ display: 'block', marginTop: '20px' }}>Message *<textarea name="message" required rows="6" style={{ display: 'block', width: '100%', marginTop: '8px', padding: '12px', border: '1px solid var(--line)', resize: 'vertical' }} /></label>
            <button className="button button-primary" type="submit" style={{ marginTop: '20px' }}>Submit Application</button>
          </form>
        </div>
      </section>
    </main>
  );
}
