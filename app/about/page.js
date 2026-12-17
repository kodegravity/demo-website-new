import Link from 'next/link';
import CTA from '../components/CTA';

export const metadata = {
  title: 'About Quantorule | Technology Strategy & Delivery',
  description: 'Discover how Quantorule partners with organizations to build reliable technology. Our mission, approach, and commitment to sustainable business solutions.',
};

export default function About() {
  return (
    <main>
      {/* Hero */}
      <section className="hero service-hero">
        <div className="page-width hero-content-service">
          <h1 style={{ fontSize: '48px', marginBottom: '24px' }}>About Quantorule</h1>
          <p style={{ fontSize: '18px', maxWidth: '600px', color: '#60727d', lineHeight: '1.6' }}>Practical technology delivery for organizations navigating complexity, growth, and competitive pressure.</p>
        </div>
      </section>

      {/* Mission */}
      <section className="section">
        <div className="page-width">
          <div style={{ maxWidth: '800px', marginBottom: '48px' }}>
            <h2 style={{ marginBottom: '24px' }}>Who We Are</h2>
            <p style={{ fontSize: '16px', color: '#60727d', lineHeight: '1.7', marginBottom: '16px' }}>
              QuantoRule is a technology consulting company specializing in software engineering, cloud solutions, and digital transformation.
            </p>
            <p style={{ fontSize: '16px', color: '#60727d', lineHeight: '1.7', marginBottom: '16px' }}>
              QuantoRule is a subsidiary of Codeqube Inc, operating under its own brand identity and delivering innovative technology and software consulting solutions.
            </p>

            <h2 style={{ marginBottom: '16px', marginTop: '32px' }}>Corporate Structure</h2>
            <p style={{ fontSize: '16px', color: '#60727d', lineHeight: '1.7', marginBottom: '16px' }}>
              Quantorule operates as the technology consulting and software engineering brand of Codeqube Inc. This structure keeps the company identity and client-facing services distinct while maintaining a shared legal entity.
            </p>

            <h2 style={{ marginBottom: '24px', marginTop: '32px' }}>Our Mission</h2>
            <p style={{ fontSize: '16px', color: '#60727d', lineHeight: '1.7', marginBottom: '16px' }}>
              At Quantorule, we believe technology should enable better business outcomes—not create complexity or burden. Our mission is to partner with growing organizations to navigate technology challenges, make strategic decisions with confidence, and build systems that are secure, maintainable, and aligned with your operating model.
            </p>
            <p style={{ fontSize: '16px', color: '#60727d', lineHeight: '1.7', marginBottom: '16px' }}>
              We combine deep technical expertise across software development, cloud infrastructure, data platforms, security, and operations with pragmatic business thinking. This means honest assessments, visible tradeoffs, realistic timelines, and solutions your team can operate independently after our engagement concludes.
            </p>
            <p style={{ fontSize: '16px', color: '#60727d', lineHeight: '1.7' }}>
              Whether you're modernizing legacy systems, accelerating growth through new capabilities, responding to market pressure, or building the infrastructure for scale, we approach your challenges as partners committed to sustainable, long-term value.
            </p>
          </div>

          <div className="outcomes-grid" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
            <div className="outcome">
              <strong>Strategic Partnership</strong>
              <h3>Long-term thinking</h3>
              <p>We invest in understanding your industry, competitive landscape, and business strategy to inform technology decisions.</p>
            </div>
            <div className="outcome">
              <strong>Technical Rigor</strong>
              <h3>Sustainable solutions</h3>
              <p>We design systems for performance, security, scalability, and maintainability—not quick fixes or technical debt.</p>
            </div>
            <div className="outcome">
              <strong>Practical Delivery</strong>
              <h3>Clear outcomes</h3>
              <p>We deliver measurable results with visible progress, regular communication, and accountability throughout engagement.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Value */}
      <section className="section section-light">
        <div className="page-width">
          <h2 style={{ marginBottom: '48px' }}>Core Principles</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '40px' }}>
            <div>
              <h3 style={{ marginBottom: '16px' }}>Technical Excellence</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6' }}>We deliver work that meets rigorous standards for code quality, architecture, security, and performance. Technical excellence isn't a nice-to-have—it's foundational.</p>
            </div>
            <div>
              <h3 style={{ marginBottom: '16px' }}>Business Pragmatism</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6' }}>We make technology decisions in context of your budget, timeline, and risk tolerance. Perfect solutions that can't be implemented aren't helpful.</p>
            </div>
            <div>
              <h3 style={{ marginBottom: '16px' }}>Transparency & Trust</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6' }}>We're candid about challenges, costs, tradeoffs, and timelines. Your confidence in our judgment is our most valuable asset.</p>
            </div>
            <div>
              <h3 style={{ marginBottom: '16px' }}>Strategic Thinking</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6' }}>We connect technology decisions to your business strategy, competitive positioning, and long-term growth plans.</p>
            </div>
            <div>
              <h3 style={{ marginBottom: '16px' }}>Partnership Approach</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6' }}>We work closely with your leadership and teams as collaborators, not external vendors. Your success is our success.</p>
            </div>
            <div>
              <h3 style={{ marginBottom: '16px' }}>Sustainable Results</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6' }}>We design for long-term value. Our work should improve your organization's capability to evolve technology independently.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Working relationship */}
      <section className="section">
        <div className="page-width">
          <h2 style={{ marginBottom: '32px' }}>How Engagements Typically Progress</h2>
          <div className="process-grid">
            <div>
              <p className="process-number">01</p>
              <h3>Discovery & Strategy</h3>
              <p>We deeply understand your business, technology landscape, goals, and constraints. We develop a clear strategy and recommendations aligned with your objectives.</p>
            </div>
            <div>
              <p className="process-number">02</p>
              <h3>Architecture & Planning</h3>
              <p>We design the solution, detail technical approach, establish timelines and milestones, identify risks, and align stakeholders on the path forward.</p>
            </div>
            <div>
              <p className="process-number">03</p>
              <h3>Iterative Delivery</h3>
              <p>Work progresses through reviewable phases. Teams test, validate, and provide feedback before we move forward. Quality and communication are continuous.</p>
            </div>
            <div>
              <p className="process-number">04</p>
              <h3>Launch & Transition</h3>
              <p>Deployment is carefully managed to minimize disruption. We provide training, comprehensive documentation, and close support through stabilization.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section section-light">
        <div className="page-width">
          <h2 style={{ marginBottom: '48px' }}>Get in Touch</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '40px' }}>
            <div>
              <h3 style={{ marginBottom: '16px' }}>Email</h3>
              <p style={{ color: '#60727d' }}><a href="mailto:info@quantorule.com" style={{ color: 'var(--teal)', fontWeight: '600' }}>info@quantorule.com</a></p>
            </div>
            <div>
              <h3 style={{ marginBottom: '16px' }}>Address</h3>
              <p style={{ color: '#60727d' }}>DBA (Doing Business As): Codeqube Inc.<br />10 Four Seasons Pl<br />Etobicoke, ON M9B 6H7</p>
            </div>
            <div>
              <h3 style={{ marginBottom: '16px' }}>Let's Talk</h3>
              <p><Link className="button button-small button-primary" href="/contact">Schedule a Call</Link></p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA
        title="Ready to work together?"
        description="Let's discuss the systems, workflows, or technology decisions that need attention next."
        buttonText="Start a conversation"
        buttonHref="/contact"
      />
    </main>
  );
}
