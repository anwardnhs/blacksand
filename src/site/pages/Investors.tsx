import { Link } from 'react-router-dom';
import { ArrowUpRight, Download, FileText } from 'lucide-react';
import { financials, financialYear, nairaPerUsd, shareholders } from '../content';
import { Brand } from '../components/Shell';
import { PageIntro, TextLink, NextPage } from '../components/UI';

function FinancialMetrics() {
  return <div className="financial-metrics">
    {financials.map(item => <div key={item.label}>
      <span className="financial-label">{item.label}</span>
      <strong>{item.nairaValue}</strong>
      <span className="financial-usd">{item.usdValue}</span>
    </div>)}
  </div>;
}

function CurrencyNote() {
  return <p className="currency-note">Illustrative dual-currency presentation translated at ₦{nairaPerUsd.toLocaleString('en-NG')} per US$1.00.</p>;
}

export function Investors() {
  return <>
    <section className="investor-intro container">
      <div className="breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><span>Investors</span></div>
      <div className="investor-intro-grid">
        <div><h1>Investor <em>relations.</em></h1>
          <p>Results, reports and company information for shareholders and analysts. Blacksand is listed in Lagos and London (LSE: BLSD).</p></div>
        <div className="investor-brand"><Brand /><span>Investor centre</span></div>
      </div>
    </section>
    <section className="section container investor-highlights">
      <div className="financial-heading"><h2>Financial highlights</h2><span>FY{financialYear}</span></div>
      <FinancialMetrics />
      <CurrencyNote />
      <TextLink to="/investors/financials">Financial performance</TextLink>
    </section>
    <section className="section container" id="shareholders">
      <div className="financial-heading"><h2>Major shareholders</h2><span>Share register</span></div>
      <p>Blacksand Plc is an independent listed company. No single shareholder controls the company. Danhassan &amp; Co. is a significant shareholder, represented on the Board by Femi Ayodeji.</p>
      <div className="table-wrap"><table><caption className="sr-only">Major shareholders and holdings</caption>
        <thead><tr><th scope="col">Shareholder</th><th scope="col">Holding</th></tr></thead>
        <tbody>{shareholders.map(item => <tr key={item.name}><th scope="row">{item.name}</th>
          <td>{item.holding.toFixed(1)}%</td></tr>)}</tbody>
      </table></div>
    </section>
    <section className="container investor-link-list">
      {[
        ['Financial performance', 'See group revenue, earnings and assets, reported in naira and US dollars.', '/investors/financials'],
        ['Reports & resources', 'Download the latest financial snapshot or contact us to request reports and filings.', '/investors/reports'],
        ['Corporate governance', 'Meet the Board and see how it oversees the company.', '/company/governance'],
      ].map(([title, text, route]) => <Link key={route} to={route}><div><h2>{title}</h2><p>{text}</p></div><ArrowUpRight size={24} /></Link>)}
    </section>
    <NextPage title="Investor enquiries" to="/contact?topic=investors" link="Contact the team" />
  </>;
}

export function Financials() {
  const maximum = Math.max(...financials.slice(0, 3).map(item => item.nairaTrillions));
  return <>
    <PageIntro label="Financial performance" title={<>Financial <em>performance.</em></>}
      text={'Group FY' + financialYear + ' highlights reflecting revenue scale, operating earnings, and balance-sheet strength.'} />
    <section className="section container investor-highlights">
      <div className="financial-heading"><h2>Financial highlights</h2><span>FY{financialYear}</span></div>
      <FinancialMetrics />
      <CurrencyNote />
      <div className="financial-bars" aria-label="Financial highlights in naira trillions">
        {financials.slice(0, 3).map(item => <div key={item.label}><span>{item.label}</span>
          <div className="bar-track" aria-hidden="true"><div style={{ width: item.nairaTrillions / maximum * 100 + '%' }} /></div>
          <strong>{item.nairaValue}</strong></div>)}
      </div>
      <div className="table-wrap"><table><caption className="sr-only">FY{financialYear} financial highlights</caption>
        <thead><tr><th scope="col">Metric</th><th scope="col">Naira (NGN)</th><th scope="col">US dollars (USD)</th></tr></thead>
        <tbody>{financials.map(item => <tr key={item.label}><th scope="row">{item.label}</th>
          <td>{item.nairaValue}</td><td>{item.usdValue}</td></tr>)}</tbody>
      </table></div>
      <a className="button button-dark" href="/documents/financial-snapshot-fy2026.csv" download><Download size={20} /> Download data (CSV)</a>
    </section>
    <NextPage to="/investors/reports" title="Reports & resources" link="View resources" />
  </>;
}

export function Reports() {
  return <>
    <PageIntro label="Reports & resources" title={<>Investor <em>resources.</em></>}
      text="Financial information and company documents for shareholders and analysts." />
    <section className="section container">
      <div className="download-row"><FileText size={30} /><div><h2>FY{financialYear} financial snapshot</h2><p>Consolidated revenue, EBITDA, net income, and total assets in NGN and USD · CSV</p></div>
        <a className="button button-dark" href="/documents/financial-snapshot-fy2026.csv" download>Download <Download size={20} /></a>
      </div>
      <div className="notice"><h2>Request statutory filings &amp; reports</h2><p>Institutional investors, analysts, and shareholders may contact our Investor Relations team for annual reports, regulatory filings, or results materials.</p>
        <TextLink to="/contact?topic=investors">Investor enquiries</TextLink>
      </div>
    </section>
    <NextPage to="/company/governance" title="Corporate governance" link="Explore governance" />
  </>;
}
