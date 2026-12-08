'use client';
import { useEffect, useState } from 'react';

// Slides use KSDO’s own photographs from the organizational profile.
const slides = [
  { src: '/projects/scholars-hope-secondary.jpg', tag: 'Scholarships', title: 'Talent should never be limited by poverty', text: 'KSDO scholars at Hope Secondary School, Lietnhom, supported through our merit- and need-based sponsorship programme.', credit: 'KSDO scholars, Hope Secondary School' },
  { src: '/projects/scholars-thiik-mangar-4.jpg', tag: 'Learning', title: 'Learning that reaches rural schools', text: 'Our education work strengthens schools in rural and low-income communities across South Sudan.', credit: 'KSDO education programme' },
  { src: '/projects/scholars-marol-academy.jpg', tag: 'Students', title: 'Opportunity for the next generation', text: 'Young people in KSDO’s sponsorship programme are supported to build careers and serve their communities.', credit: 'KSDO scholars, Marol Academy' },
  { src: '/projects/scholars-mayom-biong-2.jpg', tag: 'Community', title: 'Education that brings communities together', text: 'Schools, families and partners working together to keep children learning.', credit: 'KSDO scholars, Mayom Biong Secondary School' },
];

export default function ProjectCarousel() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setActive((v) => (v + 1) % slides.length), 15000);
    return () => window.clearInterval(id);
  }, []);
  const s = slides[active];
  return (
    <section className="section featured">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow" style={{ color: 'var(--green)' }}>Our work in South Sudan</div>
          <h2>Education. Skills. Opportunity.</h2>
          <p>A look at the students, schools and communities at the heart of KSDO’s work.</p>
        </div>
        <div className="feature-stage" aria-roledescription="carousel">
          <div className="feature-image" style={{ backgroundImage: `url('${s.src}')` }} />
          <div className="feature-shade" />
          <div className="feature-copy" key={active}>
            <span className="feature-tag">{s.tag}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <a className="btn btn-yellow" href="/projects">See our projects →</a>
            <small className="feature-credit">Photo: {s.credit}</small>
          </div>
          <div className="feature-controls">
            <button onClick={() => setActive((v) => (v + slides.length - 1) % slides.length)} aria-label="Previous slide">←</button>
            <div className="feature-dots">
              {slides.map((sl, i) => (
                <button key={sl.src} aria-label={`Show slide ${i + 1}`} aria-current={active === i} onClick={() => setActive(i)} />
              ))}
            </div>
            <button onClick={() => setActive((v) => (v + 1) % slides.length)} aria-label="Next slide">→</button>
          </div>
          <span className="feature-timer">Automatic rotation · 15 seconds</span>
        </div>
      </div>
    </section>
  );
}
