import Link from 'next/link';
import { org } from '@/lib/site';

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footergrid">
          <div>
            <Link href="/" className="brand footer-brand">
              <img className="brand-logo" src={org.logo} alt="" />
              <span>
                KNOWLEDGE SPEAR
                <br />
                <small>DEVELOPMENT ORGANIZATION</small>
              </span>
            </Link>
            <p>
              Knowledge is Freedom.
              <br />
              Expanding educational opportunity and empowering communities in South Sudan.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <div className="footerlinks">
              <Link href="/about">About KSDO</Link>
              <Link href="/programmes">Our Programmes</Link>
              <Link href="/projects">Projects</Link>
              <Link href="/scholarships">Scholarships</Link>
              <Link href="/team">Our Team</Link>
            </div>
          </div>
          <div>
            <h4>Support</h4>
            <div className="footerlinks">
              <Link href="/donate">Donate</Link>
              <Link href="/get-involved">Partner with us</Link>
              <Link href="/get-involved">Volunteer</Link>
              <Link href="/contact">Contact us</Link>
              <Link href="/privacy">Privacy notice</Link>
            </div>
          </div>
          <div>
            <h4>Contact</h4>
            <p>
              {org.address}
              <br />
              <a href={`tel:${org.phones[0].replace(/\s/g, '')}`}>{org.phones[0]}</a>
              <br />
              <a href={`tel:${org.phones[1].replace(/\s/g, '')}`}>{org.phones[1]}</a>
              <br />
              <a href={`mailto:${org.email}`}>{org.email}</a>
            </p>
          </div>
        </div>
        <div className="copyright">
          <span>© {new Date().getFullYear()} Knowledge Spear Development Organization. Reg. No. 5219.</span>
          <span>Built around the belief that Knowledge is Freedom.</span>
        </div>
      </div>
    </footer>
  );
}

