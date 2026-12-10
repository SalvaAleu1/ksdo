import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { org, team, slugify } from '@/lib/site';

type Props = { params: Promise<{ member: string }> };

export function generateStaticParams() {
  return team.map((person) => ({ member: slugify(person.name) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { member } = await params;
  const person = team.find((item) => slugify(item.name) === member);
  if (!person) return { title: 'Team member not found', robots: { index: false, follow: true } };
  const description = `${person.name} is ${person.role} at Knowledge Spear Development Organization (KSDO), supporting education and community development in South Sudan. ${person.bio}`;
  return {
    title: `${person.name} – ${person.role}`,
    description,
    alternates: { canonical: `/team/${member}` },
    openGraph: { title: `${person.name} | KSDO`, description, type: 'profile', images: [{ url: person.photo, alt: `${person.name}, ${person.role} at KSDO` }] },
  };
}

export default async function TeamMemberPage({ params }: Props) {
  const { member } = await params;
  const person = team.find((item) => slugify(item.name) === member);
  if (!person) return <main className="section wrap"><h1>Team member not found</h1><Link className="btn btn-green" href="/team">Meet the KSDO team</Link></main>;
  const profileJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: person.role,
    description: person.bio,
    image: `https://ksdoss.org${person.photo}`,
    url: `https://ksdoss.org/team/${member}`,
    email: org.email,
    worksFor: { '@type': 'NGO', name: org.name, url: org.siteUrl },
  };
  return <>
    <SiteHeader />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }} />
    <section className="pagehero"><div className="wrap"><div className="eyebrow">KSDO leadership & team</div><h1>{person.name}</h1><p>{person.role} · Knowledge Spear Development Organization, South Sudan</p></div></section>
    <main className="section"><div className="wrap programme-detail">
      <div className="programme-photo"><Image src={person.photo} alt={`${person.name}, ${person.role} at KSDO`} width={720} height={900} sizes="(max-width: 800px) 100vw, 45vw" priority /></div>
      <div className="prose"><div className="eyebrow" style={{ color: 'var(--green)' }}>Role & responsibilities</div><h2>{person.role}</h2><p>{person.bio}</p><p>{org.name} works to expand inclusive education and strengthen communities across South Sudan.</p><p><strong>Official contact:</strong> <a href={`mailto:${org.email}`}>{org.email}</a></p>{person.phone && <p><strong>Telephone:</strong> <a href={`tel:${person.phone.replace(/\\s/g, '')}`}>{person.phone}</a></p>}<Link className="btn btn-green" href="/team">Meet the full team →</Link></div>
    </div></main>
    <SiteFooter />
  </>;
}
