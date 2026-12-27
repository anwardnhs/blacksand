import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { priorities } from '../content';
import { PageIntro, Photo, NextPage, TextLink } from '../components/UI';
import { NotFound } from './Utility';

export function Sustainability() {
  return <>
    <PageIntro label="Sustainability" title={<>Care for people<br /><em>and place.</em></>}
      text="The way we work matters: protecting people, limiting harm to the environment and being a responsible neighbour at every operating site." />
    <section className="sustainability-approach container">
      <div><span className="eyebrow">Our approach</span><h2>Doing the work carefully, and being answerable for its effects.</h2></div>
      <p>That means building safety checks into daily work, using water carefully, finding ways to reduce emissions and making room for local workers and suppliers.</p>
    </section>
    <section className="section container sustainability-priorities">
      <div className="plain-heading"><h2>What matters at our sites</h2></div>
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
      <h2>Site &amp; community enquiries</h2><div><p>If your question concerns a particular site or community programme, tell us which business and location you mean.</p>
      <TextLink to="/contact?topic=sustainability">Contact the team</TextLink></div>
    </div></section>
    <NextPage to="/sustainability" title="Sustainability priorities" link="All priorities" />
  </>;
}
