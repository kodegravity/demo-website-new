import Link from 'next/link';
import CTA from '../components/CTA';

export const metadata = {
  title: 'Industries | Quantorule | Technology Solutions by Sector',
  description: 'IT solutions designed for professional services, healthcare, logistics, retail, financial services, and real estate organizations.',
};

export default function Industries() {
  return (
    <main>
      {/* Hero */}
      <section className="hero service-hero">
        <div className="page-width hero-content-service">
          <h1 style={{ fontSize: '48px', marginBottom: '24px' }}>Industries We Serve</h1>
          <p style={{ fontSize: '18px', maxWidth: '600px', color: '#60727d', lineHeight: '1.6' }}>Technology solutions built around how growing organizations operate. We understand your workflow complexity, regulatory environment, and competitive pressures.</p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="section">
        <div className="page-width">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', marginTop: '40px' }}>
            <div className="industry-card" style={{ borderLeft: '3px solid var(--teal)', paddingLeft: '24px' }}>
              <h3 style={{ marginBottom: '16px' }}>Professional Services</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6', marginBottom: '16px' }}>
                Project delivery firms, consulting practices, and agencies need systems that connect engagements, time tracking, billing, and client communication. We build integrated operational systems that improve utilization tracking, project profitability, and client visibility while simplifying finance and compliance.
              </p>
              <p style={{ color: '#60727d', fontSize: '14px' }}>Focus: Project operations, resource planning, time & billing automation, client portals, revenue recognition</p>
            </div>

            <div className="industry-card" style={{ borderLeft: '3px solid var(--teal)', paddingLeft: '24px' }}>
              <h3 style={{ marginBottom: '16px' }}>Healthcare Operations</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6', marginBottom: '16px' }}>
                Healthcare organizations operate under strict regulatory requirements and handle sensitive data. We design secure operational systems for scheduling, patient records, referral workflows, compliance reporting, and clinical decision support—built with security and data governance from the ground up.
              </p>
              <p style={{ color: '#60727d', fontSize: '14px' }}>Focus: HIPAA compliance, workflow security, patient data management, compliance reporting, operational dashboards</p>
            </div>

            <div className="industry-card" style={{ borderLeft: '3px solid var(--teal)', paddingLeft: '24px' }}>
              <h3 style={{ marginBottom: '16px' }}>Logistics & Supply Chain</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6', marginBottom: '16px' }}>
                Logistics operations require real-time visibility across dispatch, inventory, fleet, and supplier coordination. We build systems that provide operational intelligence, reduce manual exception handling, improve asset utilization, and enable data-driven decision-making across your network.
              </p>
              <p style={{ color: '#60727d', fontSize: '14px' }}>Focus: Dispatch optimization, real-time tracking, inventory synchronization, supplier integration, predictive analytics</p>
            </div>

            <div className="industry-card" style={{ borderLeft: '3px solid var(--teal)', paddingLeft: '24px' }}>
              <h3 style={{ marginBottom: '16px' }}>Retail & E-Commerce</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6', marginBottom: '16px' }}>
                Retail operations balance store management, inventory coordination, customer data, and omnichannel expectations. We build systems that unify point-of-sale, inventory, e-commerce, and analytics—enabling consistent customer experience and operational efficiency across channels.
              </p>
              <p style={{ color: '#60727d', fontSize: '14px' }}>Focus: Omnichannel operations, inventory synchronization, customer analytics, dynamic pricing, store operations</p>
            </div>

            <div className="industry-card" style={{ borderLeft: '3px solid var(--teal)', paddingLeft: '24px' }}>
              <h3 style={{ marginBottom: '16px' }}>Real Estate & Property Management</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6', marginBottom: '16px' }}>
                Property management requires coordination across leasing, maintenance, inspections, tenant communication, and financial reporting. We design systems that streamline workflows, improve tenant experience, optimize maintenance operations, and provide portfolio-level financial visibility.
              </p>
              <p style={{ color: '#60727d', fontSize: '14px' }}>Focus: Tenant portals, maintenance management, lease tracking, financial reporting, document management</p>
            </div>

            <div className="industry-card" style={{ borderLeft: '3px solid var(--teal)', paddingLeft: '24px' }}>
              <h3 style={{ marginBottom: '16px' }}>Financial Services & Administration</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6', marginBottom: '16px' }}>
                Finance and administration teams need dependable systems with strong controls, audit trails, and reconciliation capabilities. We build systems that automate workflows, enforce approvals, enable reconciliation, support regulatory reporting, and provide transparent financial visibility.
              </p>
              <p style={{ color: '#60727d', fontSize: '14px' }}>Focus: Workflow automation, approvals and controls, reconciliation, audit trails, regulatory reporting</p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section section-light">
        <div className="page-width">
          <h2 style={{ marginBottom: '48px' }}>Why Industry-Focused Expertise Matters</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '40px' }}>
            <div>
              <h3 style={{ marginBottom: '16px' }}>Regulatory Knowledge</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6' }}>We understand compliance requirements specific to your industry and design systems that meet regulations from the ground up, not as an afterthought.</p>
            </div>
            <div>
              <h3 style={{ marginBottom: '16px' }}>Workflow Understanding</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6' }}>We have hands-on experience with your industry's typical workflows, pain points, and operational patterns. This accelerates discovery and improves solution quality.</p>
            </div>
            <div>
              <h3 style={{ marginBottom: '16px' }}>Proven Patterns</h3>
              <p style={{ color: '#60727d', lineHeight: '1.6' }}>We've solved similar problems for other organizations in your industry. We can leverage proven patterns while customizing for your specific needs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTA
        title="Let's discuss your industry challenges"
        description="We'd like to learn more about your business and how we can help."
        buttonText="Schedule a consultation"
        buttonHref="/contact"
      />
    </main>
  );
}
