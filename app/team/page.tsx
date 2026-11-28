import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';

const people = [
  {name:'John Tier Bak',role:'Founder & Executive Director',bio:[
    'John Tier Bak founded Knowledge Spear Development Organization to advance education and help communities use knowledge as a foundation for progress. Born in rural South Sudan in 1989, he fled to Kenya in 2004 to pursue education and completed his primary and secondary schooling at Kakuma Refugee Camp. His experience as a young refugee shaped his belief that ideas and education can change society.',
    'He began humanitarian work in 2010 as a Field Officer with the Carter Center’s Sudan Guinea Worm Eradication Program. During his undergraduate studies in India, he took part in community outreach supporting older people, women and young people. After returning to South Sudan, he worked as a Nutrition Assistant with Action for Development (AFOD) in 2018, then as a Programme Instructor with Ujamaa Africa on gender-based violence and sexual assault prevention.',
    'He later served as Financial Controller at SunGate, a solar energy company, in 2019, and joined the South Sudan Pensions Fund in 2021 as Assistant Manager. He holds a BA in Economics from Loyola College, Chennai, and an MA in Economics from Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar, India. He believes that personal success is measured not only by individual achievement, but also by using knowledge to enlighten and uplift others.'
  ],education:'MA Economics, KIIT University, Bhubaneswar · BA Economics, Loyola College, Chennai'},
  {name:'Deng Akech Deng',role:'Co-founder & Programme Coordinator',bio:[
    'Deng Akech Deng is a lawyer, theologian, civil servant and public health worker who supports programme coordination at KSDO.',
    'His professional experience includes work with African Leadership and Reconciliation Ministries in Lietnhom, Warrap State, and the Carter Center’s South Sudan Guinea Worm Eradication Program, where he served as an Area Supervisor. Before that, he served as Secretary in the Office of the Payam Administrator in Pathuon East Payam, Gogrial East County, Warrap State.'
  ],education:'Bachelor of Law, University of Juba · Diploma in Public Health · Diploma in Theology'},
  {name:'Simon Majook Mou',role:'Administration & Human Resources',bio:[
    'Simon Majook Mou is an agricultural scientist, teacher and Executive Board member responsible for administration and human resource management at KSDO.',
    'He has taught at various schools across South Sudan since 2019 and brings experience in education and agricultural science to the organization.'
  ],education:'BSc Agriculture, Alexandria University, Egypt'},
  {name:'Monicah Adut Lueth',role:'Field Officer',bio:[
    'Monicah Adut Lueth is a geologist, entrepreneur and Executive Board member serving as a Field Officer at KSDO.',
    'She has worked as a Marketing Executive with Dove Link Multipurpose Limited. During her university years, she also pursued modelling and was named the first Miss University of Juba in 2019.'
  ],education:'BSc Honours in Geology and Mining, University of Juba'},
  {name:'Mary Arun Mawat',role:'Administrative Assistant & Treasurer',bio:[
    'Mary Arun Mawat is an Executive Board member and Treasurer of KSDO, supporting the organization’s administrative and financial responsibilities.',
    'Her professional experience includes work with Greater Pioneer Operating Company (GPOC) in Juba and the Norwegian Refugee Council.'
  ],education:'BSc Natural Resources, University of Juba'},
  {name:'Salva Aleu Wol Aleu',role:'Education Assistant',bio:[
    'Salva Aleu Wol Aleu supports KSDO’s education work, helping advance the organization’s commitment to access to learning, inclusive education and opportunities for children and young people.',
    'His interests include youth development, educational opportunity, climate action and the use of technology to support community development.'
  ],education:'Education and youth development'}
];

export default function TeamPage(){
 return <><SiteHeader/>
  <section className="pagehero"><div className="wrap"><div className="eyebrow">Leadership, experience & service</div><h1>The people behind KSDO.</h1><p>Our team brings together experience in economics, law, public health, agriculture, geology, administration and education in service of stronger learning opportunities and communities.</p></div></section>
  <main className="section"><div className="wrap">
   <div className="team-intro"><div><div className="eyebrow" style={{color:'var(--green)'}}>Our team</div><h2>Different expertise. One shared purpose.</h2></div><p>KSDO is guided by people committed to integrity, accountability, inclusive education and community development.</p></div>
   <div className="team-professional">{people.map((p,i)=><article className="team-profile" key={p.name}><div className="team-profile-index"><span>0{i+1}</span><span>KSDO TEAM</span><div className="team-monogram">{p.name.split(' ').map(x=>x[0]).slice(0,2).join('')}</div><div className="team-index-rule"/></div><div className="profile-content"><div className="profile-role">{p.role}</div><h2>{p.name}</h2>{p.bio.map((paragraph,j)=><p key={j}>{paragraph}</p>)}<div className="profile-education"><strong>Education</strong><span>{p.education}</span></div></div></article>)}</div>
   <div className="team-values"><div><span className="eyebrow" style={{color:'var(--green)'}}>Our commitment</span><h2>Professional service, rooted in community.</h2></div><p>We work with honesty, respect, equality, responsibility, accountability, integrity, kindness, compassion, gratitude, creativity, perseverance and courage.</p></div>
  </div></main>
  <footer className="footer"><div className="wrap copyright"><span>© {new Date().getFullYear()} Knowledge Spear Development Organization</span><span>Knowledge is Freedom.</span></div></footer></>
}