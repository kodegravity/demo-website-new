import Link from 'next/link';
import CTA from '../components/CTA';

export const metadata = {
  title: 'How We Work | Quantorule | Delivery Methodology',
  description: 'Our proven approach to technology delivery. From discovery through long-term support—structured process that balances planning with practical execution.',
};

export default function HowWeWork() {
  return (
    <main>
      <section className="hero service-hero">
        <div className="page-width hero-content-service">
          <h1>How We Deliver</h1>
          <p>A proven methodology that balances careful planning with practical execution. We structure engagements to manage risk, ensure alignment, and deliver measurable value—from first conversation through long-term support.</p>
        </div>
      </section>

      <section className="section">
        <div className="page-width">
          <div className="service-detail">
            <h2>Our Five-Phase Engagement Process</h2>
            <p>Every engagement follows a structured approach designed to understand your business, plan carefully, execute with quality, and ensure successful transition to your operational teams.</p>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="page-width">
          <div className="process-grid-large">
            <div className="process-card">
              <p className="process-number">1</p>
              <h3>Discovery & Strategy</h3>
              <p>We invest time understanding your business, competitive environment, technology landscape, and strategic goals. We document current systems, identify constraints and risks, engage key stakeholders, and develop clear recommendations aligned with your objectives.</p>
              <ul className="process-details">
                <li>Business strategy and competitive positioning</li>
                <li>Current technology landscape and dependencies</li>
                <li>Organizational structure and decision-making patterns</li>
                <li>Risk assessment and regulatory requirements</li>
                <li>Strategic recommendations and roadmap</li>
              </ul>
            </div>

            <div className="process-card">
              <p className="process-number">2</p>
              <h3>Architecture & Planning</h3>
              <p>Based on discovery insights, we design the solution, establish technical direction, detail implementation approach, create realistic timelines and budgets, and identify dependencies and risks that need management.</p>
              <ul className="process-details">
                <li>Technical architecture and design documentation</li>
                <li>Detailed implementation roadmap and phases</li>
                <li>Resource requirements and team structure</li>
                <li>Budget and timeline with contingency</li>
                <li>Risk management and mitigation strategies</li>
              </ul>
            </div>

            <div className="process-card">
              <p className="process-number">3</p>
              <h3>Iterative Delivery</h3>
              <p>We execute the plan with discipline and transparency. Work progresses through reviewable phases. Teams test working software, provide feedback, and validate against requirements. Quality assurance and communication are continuous.</p>
              <ul className="process-details">
                <li>Phased development with regular deliverables</li>
                <li>Continuous testing and quality assurance</li>
                <li>Regular progress reviews and stakeholder updates</li>
                <li>Risk monitoring and proactive issue management</li>
                <li>Change management and scope control</li>
              </ul>
            </div>

            <div className="process-card">
              <p className="process-number">4</p>
              <h3>Launch & Transition</h3>
              <p>Deployment is carefully planned and orchestrated to minimize operational disruption. We provide training, comprehensive documentation, runbooks, and close support through go-live and stabilization.</p>
              <ul className="process-details">
                <li>Deployment planning and risk mitigation</li>
                <li>User training and adoption planning</li>
                <li>Comprehensive operational documentation</li>
                <li>Go-live support and issue response</li>
                <li>Performance monitoring and optimization</li>
              </ul>
            </div>

            <div className="process-card">
              <p className="process-number">5</p>
              <h3>Support & Optimization</h3>
              <p>The engagement doesn't end at launch. We provide ongoing support, identify optimization opportunities, respond to issues, and help shape your technology roadmap for long-term success.</p>
              <ul className="process-details">
                <li>Technical support and troubleshooting</li>
                <li>Performance optimization and tuning</li>
                <li>Maintenance and regular updates</li>
                <li>Enhancement planning and backlog</li>
                <li>Strategic technology planning</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="page-width">
          <h2>Why This Approach Works</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <h3>Deep Alignment</h3>
              <p>By starting with thorough discovery, we ensure recommendations and solutions align with your actual business needs, constraints, and operating reality—not assumptions.</p>
            </div>
            <div className="benefit-item">
              <h3>Risk Management</h3>
              <p>Structured planning, visible milestones, and proactive risk management ensure we identify and mitigate issues before they become expensive problems.</p>
            </div>
            <div className="benefit-item">
              <h3>Quality Outcomes</h3>
              <p>Rigorous planning, iterative validation, comprehensive testing, and detailed documentation result in systems that are reliable, maintainable, and built to last.</p>
            </div>
            <div className="benefit-item">
              <h3>Sustainable Handoff</h3>
              <p>Comprehensive training, documentation, and knowledge transfer mean your team can operate and evolve the system independently after our engagement concludes.</p>
            </div>
            <div className="benefit-item">
              <h3>Ongoing Partnership</h3>
              <p>We remain available for support, optimization, and strategic planning. Your long-term success is our mandate, not just project completion.</p>
            </div>
            <div className="benefit-item">
              <h3>Transparency</h3>
              <p>Regular communication, progress updates, visible tradeoffs, and open discussion about challenges keep all stakeholders informed and aligned throughout.</p>
            </div>
          </div>
        </div>
      </section>

      <CTA
        title="Let's work together"
        description="We're ready to apply this proven approach to your next project. Tell us about your goals."
        buttonText="Get started"
        buttonHref="/contact"
      />
    </main>
  );
}
