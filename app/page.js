import Link from 'next/link';
import CTA from './components/CTA';

export const metadata = {
  title: 'Quantorule | IT Consulting & Custom Software Development',
  description:
    'Transform complex technology challenges into reliable business solutions. Quantorule delivers strategic consulting, custom software, and managed operations for growing organizations.',
};

export default function Home() {
  const services = [
    {
      marker: '01',
      title: 'Custom Software Development',
      description: 'Purpose-built systems that eliminate manual workarounds and align with your operating model. We architect maintainable solutions designed for your teams, data, and workflow complexity.',
      detail: 'Strategy, architecture, implementation, and long-term support',
      href: '/services/software-development'
    },
    {
      marker: '02',
      title: 'Web & Mobile Applications',
      description: 'Responsive customer portals, operational dashboards, and secure internal tools. Engineered for reliability, performance, and seamless cross-platform experience.',
      detail: 'UI/UX design, APIs, authentication, integrations, and deployment',
      href: '/services/software-development'
    },
    {
      marker: '03',
      title: 'Cloud Migration & Infrastructure',
      description: 'Strategic cloud transformation with minimal operational risk. We plan migration sequencing, establish cost controls, ensure business continuity, and optimize cloud architecture.',
      detail: 'Assessment, planning, execution, optimization, and ongoing management',
      href: '/services/cloud-migration'
    },
    {
      marker: '04',
      title: 'Data & Analytics Platforms',
      description: 'Consolidate operational data into actionable intelligence. Build reliable data pipelines, governance frameworks, and analytics that enable better decision-making across your organization.',
      detail: 'Data architecture, ETL pipelines, reporting, business intelligence, and governance',
      href: '/services/data-analytics'
    },
    {
      marker: '05',
      title: 'Cyber Security & Compliance',
      description: 'Identify and mitigate risks across applications, infrastructure, identities, and user practices. Implement controls grounded in industry standards and your specific threat landscape.',
      detail: 'Risk assessment, penetration testing, hardening, compliance frameworks, and response planning',
      href: '/services/cyber-security'
    },
    {
      marker: '06',
      title: 'DevOps & Delivery Platforms',
      description: 'Enable engineering teams with repeatable, auditable deployment processes. Build observability, automation, and infrastructure-as-code practices that reduce operational friction.',
      detail: 'CI/CD pipelines, infrastructure automation, monitoring, incident response, and runbooks',
      href: '/services/devops-platform'
    },
    {
      marker: '07',
      title: 'Managed IT Operations & Support',
      description: 'Maintain operational excellence as your organization grows. Proactive monitoring, preventive maintenance, and strategic technology planning that ensures business continuity.',
      detail: 'Monitoring, ticket management, patching, capacity planning, and strategic roadmaps',
      href: '/services/managed-it'
    },
    {
      marker: '08',
      title: 'Workflow Automation & AI',
      description: 'Eliminate manual, repetitive processes with intelligent automation. Automate approvals, data entry, and orchestration across your existing systems and tools.',
      detail: 'Process analysis, RPA, workflow orchestration, AI-assisted operations, and change management',
      href: '/services/automation-ai'
    },
    {
      marker: '09',
      title: 'Data Protection & Disaster Recovery',
      description: 'Ensure recovery readiness for systems your business depends on. Design comprehensive backup strategies, validate recovery procedures, and document continuity plans.',
      detail: 'Backup architecture, recovery testing, retention policies, and business continuity planning',
      href: '/services/cloud-infrastructure'
    },
    {
      marker: '10',
      title: 'System Integration & APIs',
      description: 'Connect disparate business applications so data flows accurately and timely across your organization. Design scalable integration patterns that grow with your needs.',
      detail: 'API design, middleware implementation, data orchestration, and monitoring',
      href: '/services/software-development'
    },
  ];

  const industries = [
    { name: 'Banking & Financial Services', description: 'Secure workflows, reconciliation, regulatory reporting, approval controls, audit trails, and dependable data integration.' },
    { name: 'Automotive', description: 'Dealer and service operations, inventory visibility, connected customer workflows, and operational reporting.' },
    { name: 'Telecommunications', description: 'Customer service systems, service provisioning, workflow integration, usage data, and operational dashboards.' },
    { name: 'Retail & E-Commerce', description: 'Omnichannel operations, inventory synchronization, order management, customer data unification, and reporting.' },
    { name: 'Healthcare', description: 'Secure scheduling, referral workflows, operational systems, and governed handling of sensitive information.' },
    { name: 'Logistics & Transportation', description: 'Dispatch optimization, fleet visibility, inventory coordination, exception management, and operational analytics.' }
  ];

  return (
    <main>
      <section className="hero hero-home">
        <div className="page-width hero-content">
          <div className="hero-copy">
            <p className="eyebrow">Technology consulting & software engineering</p>
            <h1>Build technology that moves your business forward.</h1>
            <p className="hero-text">Quantorule helps organizations modernize systems, engineer secure applications, and use cloud and data capabilities with confidence. Our teams combine software expertise with practical business judgment to deliver work that lasts.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/services">Explore Our Services</Link>
              <Link className="button button-outline" href="/contact">Contact Us</Link>
            </div>
          </div>
          <figure className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=90"
              alt="Modern enterprise architecture"
            />
            <figcaption>Strategy, engineering, and delivery aligned around your business.</figcaption>
          </figure>
        </div>
        <div className="hero-feature-strip page-width">
          <div className="hero-feature-mark" aria-hidden="true">⌄⌄</div>
          <Link href="/services/cloud-infrastructure">Cloud &amp; Infrastructure</Link>
          <Link href="/services/software-development">Software Engineering</Link>
          <Link href="/services/data-analytics">Data &amp; Analytics</Link>
          <Link href="/services/automation-ai">AI &amp; Automation</Link>
        </div>
      </section>

      {/* Trust Points */}
      <section className="trust-section section-light">
        <div className="page-width">
          <div className="trust-grid">
            <div className="trust-item">
              <p><strong>Toronto-based team</strong></p>
              <p>Local expertise with a track record serving medium-sized organizations.</p>
            </div>
            <div className="trust-item">
              <p><strong>Practical, vendor-neutral guidance</strong></p>
              <p>We recommend technologies based on your needs, not vendor preferences.</p>
            </div>
            <div className="trust-item">
              <p><strong>Security-minded delivery</strong></p>
              <p>Security is built into every system we design, not added afterward.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section" id="services">
        <div className="page-width">
          <div className="section-header section-header-split">
            <div><p className="section-kicker">CAPABILITIES</p><h2>Technology that holds up in the real world.</h2></div>
            <p>From a focused improvement to a longer-term technology roadmap, our work connects business priorities to systems people can use and support.</p>
          </div>

          <div className="service-grid-modern">
            {services.map((service) => (
              <Link key={service.marker} href={service.href} className="service-card-modern">
                <span className="service-marker">{service.marker}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-detail">{service.detail}</span>
                <span className="service-link">Explore service <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Company Section */}
      <section className="section section-light">
        <div className="page-width">
          <div className="company-section company-section-split">
            <div><p className="section-kicker">THE QUANTORULE APPROACH</p><h2>Technology delivery grounded in your business reality.</h2><p>We believe systems should be designed around how your organization actually operates—not the other way around. Every engagement balances technical excellence with business pragmatism, treating your teams as partners and your long-term success as our mandate.</p><Link href="/about" className="text-link">Explore our values and methodology →</Link></div>
            <div className="company-points"><div><strong>Deep discovery phase</strong><p>We invest time understanding your operating model, constraints, risks, and business priorities before recommending solutions.</p></div><div><strong>Visible, iterative delivery</strong><p>Structured phases with regular checkpoints, clear communication, and working software that teams can test and validate.</p></div><div><strong>Handoff and continuity</strong><p>We build for maintainability and transfer knowledge so your team can operate and evolve the system independently.</p></div></div>
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="section">
        <div className="page-width">
          <div className="section-header section-header-split">
            <div><p className="section-kicker">DELIVERY METHOD</p><h2>Steady progress, from first conversation to ongoing support.</h2></div>
            <p>Our process is structured enough to manage risk and flexible enough to reflect the way your teams actually make decisions.</p>
          </div>

          <div className="process-grid-horizontal">
            <div className="process-item">
              <span className="process-num">1</span>
              <h3>Discover</h3>
              <p>Understand your business and goals</p>
            </div>
            <div className="process-item">
              <span className="process-num">2</span>
              <h3>Plan</h3>
              <p>Develop strategy and architecture</p>
            </div>
            <div className="process-item">
              <span className="process-num">3</span>
              <h3>Build</h3>
              <p>Execute with quality and transparency</p>
            </div>
            <div className="process-item">
              <span className="process-num">4</span>
              <h3>Launch</h3>
              <p>Deploy carefully with training and support</p>
            </div>
            <div className="process-item">
              <span className="process-num">5</span>
              <h3>Support</h3>
              <p>Ongoing optimization and guidance</p>
            </div>
          </div>

          <div className="section-cta">
            <Link href="/how-we-work" className="text-link">See our methodology in detail →</Link>
          </div>
        </div>
      </section>

      {/* Engagements Section */}
      <section className="section section-light">
        <div className="page-width">
          <div className="section-header section-header-split">
            <div><p className="section-kicker">WAYS TO WORK TOGETHER</p><h2>Bring us in where the work needs momentum.</h2></div>
            <p>Choose a defined project, specialist support, or an ongoing operating relationship. We will help shape the right starting point.</p>
          </div>

          <div className="engagement-cards">
            <div className="engagement-item"><span className="card-kicker">ASSESS</span>
              <h3>Cloud Readiness Assessment</h3>
              <p>Understand what should move, what should change first, and what needs to remain stable.</p><span>Typical output: prioritized roadmap and risk register</span>
            </div>
            <div className="engagement-item"><span className="card-kicker">BUILD</span>
              <h3>Web Application Build</h3>
              <p>Turn an operational need into a useful application with a clear path from prototype to release.</p><span>Typical output: working application and launch plan</span>
            </div>
            <div className="engagement-item"><span className="card-kicker">CONNECT</span>
              <h3>Dashboard & Reporting</h3>
              <p>Replace disconnected reports with shared definitions, dependable data, and views people can act on.</p><span>Typical output: reporting model and decision-ready dashboards</span>
            </div>
            <div className="engagement-item"><span className="card-kicker">IMPROVE</span>
              <h3>Automation Implementation</h3>
              <p>Find repeatable work worth automating and connect the systems that currently require manual handoffs.</p><span>Typical output: documented workflow and monitored automation</span>
            </div>
            <div className="engagement-item"><span className="card-kicker">PROTECT</span>
              <h3>Security Assessment</h3>
              <p>Build a practical view of exposure, access, recovery, and the controls that deserve attention first.</p><span>Typical output: findings, priorities, and action plan</span>
            </div>
            <div className="engagement-item"><span className="card-kicker">OPERATE</span>
              <h3>Managed Support</h3>
              <p>Keep systems maintained and issues moving while your internal team focuses on the business.</p><span>Typical output: support rhythm, monitoring, and technology backlog</span>
            </div>
          </div>

          <div className="section-cta">
            <Link href="/engagements" className="text-link">Explore engagement options →</Link>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="section">
        <div className="page-width">
          <div className="section-header section-header-split">
            <div><p className="section-kicker">INDUSTRY CONTEXT</p><h2>Technology shaped around the work behind the numbers.</h2></div>
            <p>We bring a systems view to teams where process, compliance, customer service, and operational continuity all matter.</p>
          </div>

          <div className="industries-grid">
            {industries.map((industry) => (
              <div key={industry.name} className="industry-badge">
                <h3>{industry.name}</h3><p>{industry.description}</p>
              </div>
            ))}
          </div>

          <div className="section-cta">
            <Link href="/industries" className="text-link">Learn about our industry expertise →</Link>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="section section-light" aria-labelledby="partners-heading">
        <div className="page-width">
          <div className="section-header section-header-split">
            <div>
              <p className="section-kicker">OUR PARTNERS</p>
              <h2 id="partners-heading">Partnerships across the technology landscape.</h2>
            </div>
            <p>We work alongside established organizations across software, cloud, infrastructure, and industry technology.</p>
          </div>

          <div className="partners-list" aria-label="Partner companies">
            <span>CGI</span>
            <span>OpenText</span>
            <span>Constellation Software</span>
            <span>Shopify</span>
            <span>Softchoice</span>
            <span>Compugen</span>
            <span>Long View Systems</span>
            <span>D2L</span>
            <span>Kinaxis</span>
            <span>Descartes Systems</span>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTA
        title="Ready to improve your technology?"
        description="Let's discuss how Quantorule can help your organization build better systems and make smarter technology decisions."
        buttonText="Start the conversation"
        buttonHref="/contact"
      />
    </main>
  );
}
