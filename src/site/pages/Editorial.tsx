import { useParams, useSearchParams } from 'react-router-dom';
import { articles } from '../content';
import { PageIntro, ArticleCards, Photo, NextPage, TextLink } from '../components/UI';
import { NotFound } from './Utility';

export function Perspectives() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || 'All';
  const items = category === 'All' ? articles : articles.filter(article => article.category === category);
  return <>
    <PageIntro label="Perspectives" title="Perspectives" text="Editorial briefings on integrated energy systems, operational stewardship, and the milestones shaping Blacksand Plc." />
    <section className="section container">
      <div className="filter-row">
        <div className="segmented" aria-label="Filter perspectives">{['All', 'Energy', 'Responsibility', 'Company'].map(c =>
          <button key={c} aria-pressed={category === c} onClick={() => setParams(c === 'All' ? {} : { category: c })}>{c}</button>)}</div>
        <span className="result-count" aria-live="polite">{items.length} {items.length === 1 ? 'story' : 'stories'}</span>
      </div>
      {items.length ? <ArticleCards items={items} /> : <div className="notice"><h2>No stories in this category yet.</h2>
        <button className="text-link" onClick={() => setParams({})}>View all stories</button></div>}
    </section>
    <NextPage to="/company" title="Company overview" link="About Blacksand" />
  </>;
}

export function Article() {
  const { slug } = useParams();
  const article = articles.find(item => item.slug === slug);
  if (!article) return <NotFound />;
  return <>
    <PageIntro label={article.category} title={article.title} text={article.summary} />
    <div className="container">
      <div className="article-byline"><span>Blacksand Editorial</span><span>{article.readTime}</span></div>
      <Photo name={article.photo} className="page-banner" eager caption />
    </div>
    <article className="section container article-body">
      <aside><span className="eyebrow">In this story</span>
        {article.sections.map((section, i) => <a key={section.heading} href={'#section-' + i}>{section.heading}</a>)}
        <TextLink to="/perspectives">All perspectives</TextLink>
      </aside>
      <div className="prose">{article.sections.map((section, i) =>
        <section id={'section-' + i} key={section.heading}><h2>{section.heading}</h2><p>{section.text}</p></section>)}
        <TextLink to="/businesses">Explore our businesses</TextLink>
      </div>
    </article>
    <section className="section container"><h2 className="related-heading">Related stories</h2>
      <ArticleCards items={articles.filter(item => item.slug !== article.slug)} />
    </section>
  </>;
}
