import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { projects, type Project } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Explore Knowledge Spear Development Organization projects in scholarships, learning materials, teacher support, health and food security in South Sudan.',
  alternates: { canonical: '/projects' },
  openGraph: { title: 'KSDO Projects in South Sudan', description: 'Education, teacher support and community development projects by KSDO.', url: 'https://ksdoss.org/projects', type: 'website' },
};

function ProjectCard({ p }: { p: Project }) {
  const [lead, ...more] = p.images;
  const badge = p.status === 'Active' ? 'badge-active' : p.status === 'New' ? 'badge-new' : 'badge-passive';
  const label = p.status === 'Active' ? 'Ongoing' : p.status === 'New' ? 'New' : 'Passive';
  return (
    <article className="project-card">
      <div className="project-media">
        <img src={lead.src} alt={lead.caption} loading="lazy" />
        <span className={`badge ${badge}`}>{label}</span>
      </div>
      <div className="project-body">
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <div className="project-meta">
          <span>
            <strong>Funding</strong> {p.funding}
          </span>
        </div>
        {more.length > 0 && (
          <div className="project-strip">
            {more.map((m) => (
              <figure key={m.src}>
                <img src={m.src} alt={m.caption} loading="lazy" />
                <figcaption>{m.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const active = projects.filter((p) => p.status === 'Active');
  const passive = projects.filter((p) => p.status === 'Passive');
  const fresh = projects.filter((p) => p.status === 'New');
  return (
    <>
      <SiteHeader />
      <section className="pagehero">
        <div className="wrap">
          <div className="eyebrow">Our work in action</div>
          <h1>Projects</h1>
          <p>
            KSDO’s ongoing and planned projects, supported through member and donor contributions. Each project works towards education, health and livelihoods for children, young people and women.
          </p>
        </div>
      </section>

      <main className="section">
        <div className="wrap">
          <section className="project-section">
            <div className="section-head">
              <div className="eyebrow" style={{ color: 'var(--green)' }}>Ongoing</div>
              <h2>Current projects</h2>
              <p>Projects that are active today.</p>
            </div>
            <div className="project-grid">{active.map((p) => <ProjectCard key={p.title} p={p} />)}</div>
          </section>

          <section className="project-section">
            <div className="section-head">
              <div className="eyebrow" style={{ color: 'var(--green)' }}>New</div>
              <h2>New projects</h2>
              <p>Projects that are being launched or prepared.</p>
            </div>
            {fresh.length > 0 ? (
              <div className="project-grid">{fresh.map((p) => <ProjectCard key={p.title} p={p} />)}</div>
            ) : (
              <div className="empty-state">New projects are being prepared and will be announced here. For updates, please <Link href="/contact">contact KSDO</Link>.</div>
            )}
          </section>

          {passive.length > 0 && (
            <section className="project-section">
              <div className="section-head">
                <div className="eyebrow" style={{ color: 'var(--green)' }}>Passive</div>
                <h2>Projects on hold</h2>
                <p>Projects listed in the organizational profile that are not currently active.</p>
              </div>
              <div className="project-grid">{passive.map((p) => <ProjectCard key={p.title} p={p} />)}</div>
            </section>
          )}

          <div className="center-actions">
            <Link className="btn btn-yellow" href="/donate">Support a project&nbsp; →</Link>
            <Link className="btn btn-green" href="/contact">Partner with KSDO&nbsp; →</Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
