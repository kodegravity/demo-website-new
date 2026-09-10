import Link from 'next/link';
import ServiceCard from '../components/ServiceCard';
import CTA from '../components/CTA';

export const metadata = {
  title: 'Services | Quantorule | IT Consulting & Custom Software',
  description: 'Custom software development, cloud transformation, data platforms, security, DevOps, and managed IT services for growing organizations.',
};

export default function Services() {
  return (
    <main>
      {/* Hero */}
      <section className="hero service-hero">
        <div className="page-width hero-content-service">
          <h1 style={{ fontSize: '48px', marginBottom: '24px' }}>Our Capabilities</h1>
          <p style={{ fontSize: '18px', maxWidth: '600px', color: '#60727d', lineHeight: '1.6' }}>Full-spectrum technology delivery: from custom software and cloud infrastructure to data platforms, security, automation, and managed operations.</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="page-width">
          <div className="service-grid">
            <ServiceCard
              title="Custom Software Development"
              description="Purpose-built systems designed for your operating model, teams, and workflow. From architecture through deployment and long-term support."
              href="/services/software-development"
            />
            <ServiceCard
              title="Cloud Migration & Infrastructure"
              description="Strategic cloud transformation with minimal operational risk. We plan sequencing, establish controls, optimize costs, and ensure business continuity."
              href="/services/cloud-infrastructure"
            />
            <ServiceCard
              title="Data Platforms & Analytics"
              description="Consolidate operational data into actionable intelligence. We build pipelines, governance, reporting, and analytics that enable better decisions."
              href="/services/data-analytics"
            />
            <ServiceCard
              title="Security & Compliance"
              description="Identify and mitigate risks across applications, infrastructure, and user practices. Build controls aligned with industry standards and your threat landscape."
              href="/services/cyber-security"
            />
            <ServiceCard
              title="DevOps & Delivery Platforms"
              description="Enable engineering teams with repeatable, auditable deployment processes. Build observability, automation, and reliable release practices."
              href="/services/devops-platform"
            />
            <ServiceCard
              title="Managed IT Operations"
              description="Maintain operational excellence at scale. Proactive monitoring, preventive maintenance, capacity planning, and strategic technology guidance."
              href="/services/managed-it"
            />
            <ServiceCard
              title="Workflow Automation & AI"
              description="Eliminate manual, repetitive processes with intelligent automation. Automate approvals, data entry, and orchestration across your systems."
              href="/services/automation-ai"
            />
            <ServiceCard
              title="System Integration & APIs"
              description="Connect business applications so data flows accurately across your organization. Design scalable patterns that grow with your needs."
              href="/services/software-development"
            />
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="section section-light">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="heading-note">OUR ADVANTAGE</p>
              <h2>Why organizations choose Quantorule</h2>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' }}>
            <div>
              <h3 style={{ marginBottom: '16px' }}>Vertical Expertise</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6' }}>Deep experience delivering in professional services, logistics, healthcare, financial services, real estate, and retail operations. We understand your industry's workflows, compliance requirements, and technology challenges.</p>
            </div>
            <div>
              <h3 style={{ marginBottom: '16px' }}>Technical Depth</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6' }}>Our team spans software architecture, cloud platforms, data engineering, security, and operations. We can execute complex projects or provide strategic guidance.</p>
            </div>
            <div>
              <h3 style={{ marginBottom: '16px' }}>Strategic Approach</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6' }}>We connect technology decisions to business strategy. Every recommendation is grounded in your specific context, constraints, and competitive priorities.</p>
            </div>
            <div>
              <h3 style={{ marginBottom: '16px' }}>Sustainable Delivery</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6' }}>We build for maintainability and transfer knowledge to your team. Our goal is to make your organization more capable, not dependent.</p>
            </div>
            <div>
              <h3 style={{ marginBottom: '16px' }}>Partnership Mentality</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6' }}>We work closely with your leadership and teams. Regular communication, transparent progress, and shared accountability define our engagements.</p>
            </div>
            <div>
              <h3 style={{ marginBottom: '16px' }}>Toronto-Based Team</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6' }}>Local expertise with direct access to our leadership. We understand Canadian market dynamics and serve growing organizations across major sectors.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA
        title="Let's discuss your technology needs"
        description="Schedule a consultation with our team to explore the systems, workflows, and technology decisions that matter next."
        buttonText="Schedule a call"
        buttonHref="/contact"
      />
    </main>
  );
}
