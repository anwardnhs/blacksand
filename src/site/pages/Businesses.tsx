import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { businesses } from '../content';
import { PageIntro, Photo, NextPage, TextLink } from '../components/UI';
import { NotFound } from './Utility';

const sectors: Record<string, string> = {
  upstream: 'Upstream', downstream: 'Refining & petrochemicals',
  'gas-power': 'Gas & power', trading: 'Trading & supply',
};

export function Businesses() {
  return <>
    <PageIntro label="Businesses" title={<>The Blacksand <em>portfolio.</em></>}
      text="Four integrated operating companies spanning upstream production, refining and petrochemicals, retail mobility, LNG and power infrastructure, and global maritime trading." />
    <div className="business-chapters">{businesses.map((business, i) =>
      <section className={'business-chapter chapter-' + i} key={business.slug}>
        <Photo name={business.photo} />
        <div className="chapter-copy">
          <span className="sector-label">{sectors[business.slug]}</span>
          <h2>{business.name}</h2><p>{business.description}</p>
          <Link to={'/businesses/' + business.slug} className="chapter-link">Explore the company <ArrowUpRight size={24} /></Link>
        </div>
      </section>)}
    </div>
    <NextPage to="/company/global-presence" title="Operating locations" link="View global presence" />
  </>;
}

export function BusinessDetail() {
  const { slug } = useParams();
  const business = businesses.find(item => item.slug === slug);
  if (!business) return <NotFound />;
  const next = businesses[(businesses.indexOf(business) + 1) % businesses.length];
  return <>
    <section className="subsidiary-hero">
      <Photo name={business.photo} eager /><div className="subsidiary-shade" />
      <div className="container"><Link to="/businesses" className="back-link">All businesses</Link>
        <span className="sector-label">{sectors[business.slug]}</span><h1>{business.name}</h1>
      </div>
    </section>
    <section className="subsidiary-intro container">
      <div><span className="subsidiary-metric">{business.metric}</span><p>{business.metricLabel}</p></div>
      <div><h2>{business.short}</h2>{business.paragraphs.map(p => <p key={p}>{p}</p>)}</div>
    </section>
    <section className="section container portfolio-table">
      <h2>Assets &amp; operations</h2>
      <div className="table-wrap"><table><caption className="sr-only">{business.name} asset portfolio</caption>
        <thead><tr><th scope="col">Asset</th><th scope="col">Location</th><th scope="col">Capacity / role</th></tr></thead>
        <tbody>{business.assets.map(asset => <tr key={asset.name}><th scope="row">{asset.name}</th><td>{asset.location}</td><td>{asset.detail}</td></tr>)}</tbody>
      </table></div>
    </section>
    {business.slug === 'downstream' && <section className="business-responsibility">
      <Photo name="retail" />
      <div>
        <span className="eyebrow">Retail &amp; mobility</span>
        <h2>Blacksand Flow Limited</h2>
        <p>As the retail and mobility arm of Blacksand Refining &amp; Petrochemicals, Blacksand Flow Limited connects our refining complexes directly to everyday motorists, commercial fleets, and industrial operators. Its offering spans quality-assured transport fuels, high-performance lubricants, forecourt services, and future-ready mobility infrastructure built around safety and consistent supply.</p>
        <TextLink to="/contact?topic=commercial">Commercial &amp; retail enquiries</TextLink>
      </div>
    </section>}
    <section className="business-responsibility">
      <Photo name={business.slug === 'gas-power' ? 'power' : 'fieldwork'} />
      <div><h2>Operating priorities</h2><p>Every asset operates under group-wide standards for process safety, emissions management, asset integrity, and transparent host-community partnership.</p>
        <TextLink to="/sustainability">Sustainability framework</TextLink>
      </div>
    </section>
    <NextPage title={next.name} to={'/businesses/' + next.slug} link="Next company" />
  </>;
}
