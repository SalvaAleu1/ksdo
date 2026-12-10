import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import type { Metadata } from 'next';
import { donation, org } from '@/lib/site';

export const metadata = {
  title: 'Donate',
  description: 'Support Knowledge Spear Development Organization’s education and community programmes in South Sudan.',
  alternates: { canonical: '/donate' },
  openGraph: { title: 'Support KSDO', description: 'Support education and community development in South Sudan.', url: 'https://ksdoss.org/donate', type: 'website' },
};

const bank = donation.bank;
const hasBankDetails = Boolean(bank.accountName || bank.bankName || bank.accountNumber || bank.branch || bank.swiftCode || bank.currency);

export default function DonatePage() {
  return (
    <>
      <SiteHeader />
      <section className="pagehero">
        <div className="wrap">
          <div className="eyebrow">Support our mission</div>
          <h1>Make a difference</h1>
          <p>Your contribution can help expand educational opportunities and strengthen community programmes in South Sudan.</p>
        </div>
      </section>
      <main className="section">
        <div className="wrap prose">
          <h2>Support KSDO’s work</h2>
          <p>{donation.note}</p>
          {hasBankDetails ? (
            <div className="contactbox">
              <h3>Bank transfer</h3>
              {bank.accountName && <p><strong>Account name:</strong> {bank.accountName}</p>}
              {bank.bankName && <p><strong>Bank:</strong> {bank.bankName}</p>}
              {bank.accountNumber && <p><strong>Account number:</strong> {bank.accountNumber}</p>}
              {bank.branch && <p><strong>Branch:</strong> {bank.branch}</p>}
              {bank.swiftCode && <p><strong>SWIFT:</strong> {bank.swiftCode}</p>}
              {bank.currency && <p><strong>Currency:</strong> {bank.currency}</p>}
              <p>{bank.reference}</p>
            </div>
          ) : (
            <div className="contactbox">
              <h3>Donation arrangements</h3>
              <p>KSDO’s bank-transfer details have not yet been provided. Please contact the organization to confirm a safe way to contribute before making a transfer.</p>
              <p><strong>Email:</strong> <a href={`mailto:${org.email}`}>{org.email}</a></p>
              <p><strong>Telephone:</strong> <a href={`tel:${org.phones[0].replace(/\\s/g, '')}`}>{org.phones[0]}</a></p>
            </div>
          )}
          {donation.externalUrl && (
            <p><a className="btn btn-yellow" href={donation.externalUrl} target="_blank" rel="noreferrer">{donation.externalLabel} →</a></p>
          )}
          <p style={{ marginTop: 28 }}><Link className="textlink" href="/projects">Explore KSDO’s projects →</Link></p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
