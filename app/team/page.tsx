import Image from 'next/image';
import Link from 'next/link';
import { slugify } from '@/lib/site';
import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import OrgChart from '@/components/OrgChart';
import { team } from '@/lib/site';

export const metadata = {
  title: 'Our Team',
  description: 'Meet the leadership, project management and programme team of Knowledge Spear Development Organization (KSDO) in South Sudan.',
  alternates: { canonical: '/team' },
  openGraph: { title: 'KSDO Leadership & Team', description: 'Meet the people advancing education and community development across South Sudan.', url: 'https://ksdoss.org/team', type: 'website' },
};

export default function TeamPage() {
  return (
    <>
      <SiteHeader />
      <section className="pagehero">
        <div className="wrap">
          <div className="eyebrow">The people behind our work</div>
          <h1>Our Team</h1>
          <p>Meet the people supporting KSDO’s work in education, health, agriculture, finance and community development.</p>
        </div>
      </section>
      <main className="section">
        <div className="wrap">
          <div className="team-intro">
            <div>
              <div className="eyebrow" style={{ color: 'var(--green)' }}>Leadership & programme delivery</div>
              <h2>Committed to expanding opportunity.</h2>
            </div>
            <p>KSDO’s team works together to advance learning opportunities and strengthen communities across South Sudan.</p>
          </div>
          <div className="team-grid">
            {team.map((person, index) => (
              <article className="team-card" key={person.name}>
                <div className={`team-photo ${person.name === 'Salva Aleu Wol Aleu' ? 'team-photo-salva' : ''}`}>
                  <Image
                    src={person.photo}
                    alt={person.name}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                    priority={index < 3}
                    quality={78}
                  />
                </div>
                <div className="team-body">
                  <div className="team-role">{person.role}</div>
                  <h2><Link href={`/team/${slugify(person.name)}`}>{person.name}</Link></h2>
                  <p>{person.bio}</p>
                  {(person.phone || person.email) && (
                    <div className="team-contact">
                      {person.phone && <a href={`tel:${person.phone.replace(/\s/g, '')}`}>{person.phone}</a>}
                      {person.email && <a href={`mailto:${person.email}`}>{person.email}</a>}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
          <section className="org-section" aria-labelledby="organogram-title">
            <div className="org-heading">
              <div className="eyebrow" style={{ color: 'var(--green)' }}>Governance & management</div>
              <h2 id="organogram-title">KSDO organizational structure</h2>
              <p>KSDO’s governance and management structure.</p>
            </div>
            <OrgChart />
          </section>
          <div className="team-note">
            <strong>Accountability in every role.</strong>
            <p>KSDO is guided by honesty, respect, equality, responsibility, accountability and integrity, and values kindness, compassion, gratitude, creativity, perseverance and courage.</p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
