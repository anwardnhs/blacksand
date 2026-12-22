import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { priorities } from '../content';
import { PageIntro, Photo, NextPage, TextLink } from '../components/UI';
import { NotFound } from './Utility';

export function Sustainability() {
  return <>
    <PageIntro label="Sustainability" title={<>Stewardship<br /><em>in action.</em></>}
      text="Our licence to operate rests on safe, lower-emission operations, environmental protection, and enduring shared value for host communities." />
    <section className="sustainability-approach container">
      <div><span className="eyebrow">Our approach</span><h2>Operational discipline with long-term accountability.</h2></div>
      <p>We integrate emissions reduction, water stewardship, process-safety barriers, and local content development directly into engineering design, capital approvals, and daily site execution across our global portfolio.</p>
    </section>
    <section className="section container sustainability-priorities">
      <div className="plain-heading"><h2>Core priorities</h2></div>
      <div className="sustainability-grid">{priorities.map(p =>
        <Link className="priority-card" to={'/sustainability/' + p.slug} key={p.slug}>
          <Photo name={p.slug === 'communities' ? 'workers' : p.slug === 'safety' ? 'fieldwork' : 'wind'} />
          <div><h3>{p.title}</h3><p>{p.description}</p><span className="text-link">Explore priority <ArrowUpRight size={20} /></span></div>
        </Link>)}
      </div>
    </section>
    <NextPage title="Sustainability enquiries" to="/contact?topic=sustainability" link="Contact the team" />
  </>;
}

export function SustainabilityDetail() {
  const { slug } = useParams();
  const priority = priorities.find(item => item.slug === slug);
  if (!priority) return <NotFound />;
  return <>
    <PageIntro label={priority.title} title={priority.title} text={priority.description}
      photo={priority.slug === 'communities' ? 'workers' : priority.slug === 'safety' ? 'fieldwork' : priority.photo} />
    <section className="section container governance-rows">
      {priority.items.map(item => <div key={item.title}><h2>{item.title}</h2><p>{item.body}</p></div>)}
    </section>
    <section className="section soft-section"><div className="container split-copy">
      <h2>Site &amp; community enquiries</h2><div><p>For questions relating to a specific operating asset or community programme, please include the operating company and location in your enquiry.</p>
      <TextLink to="/contact?topic=sustainability">Contact the team</TextLink></div>
    </div></section>
    <NextPage to="/sustainability" title="Sustainability priorities" link="All priorities" />
  </>;
}
