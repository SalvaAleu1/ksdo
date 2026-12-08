import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';

const people = [
  {name:'John Tier Bak',role:'Executive Director',unit:'Executive Leadership',initials:'JB',bio:'Leads the organization’s strategic direction, institutional leadership and overall programme delivery.',education:'Economics; humanitarian and community development experience',contact:'+211 921 300937',email:'tierbak98@gmail.com'},
  {name:'Deng Akech Deng',role:'Programme Coordinator',unit:'Programmes',initials:'DA',bio:'Coordinates programme planning and implementation across KSDO’s education and community development priorities.',education:'Bachelor of Laws, University of Juba · Diplomas in Public Health and Theology',contact:'+211 925 252174',email:'dengthonpiny@gmail.com'},
  {name:'Mary Apiny Ruop',role:'Finance Manager',unit:'Finance',initials:'MR',bio:'Oversees financial management and supports responsible stewardship, financial planning and accountability.',education:'Finance management'},
  {name:'Marko Yak Manut',role:'HR and Administration Officer',unit:'Administration',initials:'MY',bio:'Supports human resource management and the administrative systems required for effective organizational operations.',education:'Human resources and administration',contact:'+211 924 223522',email:'markoyakmanut@gmail.com'},
  {name:'Simon Majok',role:'Agriculture Coordinator',unit:'Agriculture',initials:'SM',bio:'Supports KSDO’s agriculture and livelihood work, bringing experience as an agricultural professional and teacher.',education:'BSc Agriculture, Alexandria University, Egypt'},
  {name:'Salva Aleu Wol Aleu',role:'Education Coordinator',unit:'Education',initials:'SA',bio:'Supports the organization’s education portfolio, including learning access, student support and education-related initiatives.',education:'Education and youth development'},
  {name:'Dr. Madut Ngot Aniin',role:'Health Coordinator',unit:'Health',initials:'MA',bio:'Provides health-sector coordination in support of KSDO’s community health and well-being objectives.',education:'Health professional'},
  {name:'Monica Adut',role:'Field Assistant',unit:'Field Operations',initials:'MA',bio:'Supports field-level coordination and engagement with communities and programme participants.',education:'Geology and Mining'},
  {name:'Kuel Ajang Kuel',role:'Finance Assistant',unit:'Finance',initials:'KA',bio:'Supports the finance function and day-to-day financial administration.',education:'Finance support'},
];

const units = [
  {name:'Human Resources & Administration',lead:'Marko Yak Manut',support:'Administrative and support staff'},
  {name:'Education',lead:'Salva Aleu Wol Aleu',support:'Education Coordinator · Teachers'},
  {name:'Research & Endowment',lead:'Departmental function',support:'Research and resource mobilization'},
  {name:'Health',lead:'Dr. Madut Ngot Aniin',support:'Health assistants'},
  {name:'Agriculture',lead:'Simon Majok',support:'Agriculture and livelihood support'},
  {name:'Finance',lead:'Mary Apiny Ruop',support:'Kuel Ajang Kuel · Finance Assistant'},
];

function OrgCard({title,subtitle,kind=''}:{title:string;subtitle?:string;kind?:string}) {
 return <div className={'org-card '+kind}><strong>{title}</strong>{subtitle&&<span>{subtitle}</span>}</div>;
}

export default function TeamPage(){
 return <><SiteHeader/>
  <section className="pagehero"><div className="wrap"><div className="eyebrow">Leadership, expertise & service</div><h1>Our people. Our purpose.</h1><p>KSDO brings together programme, education, finance, health, agriculture and administration expertise to advance learning and community development in South Sudan.</p></div></section>
  <main className="section"><div className="wrap">
   <div className="team-intro"><div><div className="eyebrow" style={{color:'var(--green)'}}>Leadership & team</div><h2>Working together for lasting impact.</h2></div><p>Our team supports the organization’s work through professional coordination, responsible management and close engagement with communities.</p></div>
   <div className="team-professional">{people.map((p,i)=><article className="team-profile" key={p.name}>
    <div className="team-profile-index"><span>0{i+1}</span><span>{p.unit.toUpperCase()}</span><div className="team-monogram">{p.initials}</div><div className="team-index-rule"/></div>
    <div className="profile-content"><div className="profile-role">{p.role}</div><h2>{p.name}</h2><p>{p.bio}</p><div className="profile-education"><strong>Professional background</strong><span>{p.education}</span></div>{(p.contact||p.email)&&<div className="profile-contact">{p.contact&&<a href={'tel:'+p.contact.replaceAll(' ','')}>{p.contact}</a>}{p.email&&<a href={'mailto:'+p.email}>{p.email}</a>}</div>}</div>
   </article>)}</div>
   <section className="org-section" aria-labelledby="organogram-title">
    <div className="org-heading"><div className="eyebrow" style={{color:'var(--green)'}}>Governance & management</div><h2 id="organogram-title">KSDO organizational structure</h2><p>The organogram reflects the governance and functional structure set out in the organizational profile. The Board provides oversight; the Independent Auditor provides independent assurance.</p></div>
    <div className="organogram">
      <div className="org-level"><OrgCard title="Board of Trustees" subtitle="Governing and policy-making body" kind="org-board"/></div>
      <div className="org-stem"/>
      <div className="org-level org-leadership"><OrgCard title="Executive Director" subtitle="Overall leadership & Secretariat" kind="org-exec"/><OrgCard title="Independent Auditor" subtitle="Independent oversight" kind="org-audit"/></div>
      <div className="org-stem"/>
      <div className="org-level org-management"><OrgCard title="Programme Coordinator" subtitle="Programme planning & coordination"/><OrgCard title="Project Manager" subtitle="Project implementation"/><OrgCard title="Finance Manager" subtitle="Financial management"/></div>
      <div className="org-stem"/>
      <div className="org-units">{units.map(u=><div className="org-unit" key={u.name}><OrgCard title={u.name} subtitle={u.lead}/><div className="org-unit-stem"/><div className="org-support">{u.support}</div></div>)}</div>
      <div className="org-bottom"><span>Support staff</span><span>Teachers & programme assistants</span><span>Logistics & procurement</span><span>Volunteers</span></div>
    </div>
    <p className="org-note">Departmental positions shown in the approved structure are functional roles. Names are displayed above only where identified in the current organizational profile.</p>
   </section>
   <div className="team-values"><div><span className="eyebrow" style={{color:'var(--green)'}}>Our commitment</span><h2>Accountability in every role.</h2></div><p>We are guided by honesty, respect, equality, responsibility, accountability and integrity, and value kindness, compassion, gratitude, creativity, perseverance and courage.</p></div>
   <div style={{marginTop:32}}><Link className="btn btn-green" href="/contact">Contact KSDO&nbsp; →</Link></div>
  </div></main>
  <footer className="footer"><div className="wrap copyright"><span>© {new Date().getFullYear()} Knowledge Spear Development Organization</span><span>Knowledge is Freedom.</span></div></footer></>
}
