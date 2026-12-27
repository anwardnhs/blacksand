import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { Photo, TextLink, BusinessCards, ArticleCards } from '../components/UI';

export default function Home() {
  return <>
    <section className="home-hero hero-v3">
      <Photo name="refinery" eager className="hero-photo" />
      <div className="hero-shade" />
      <div className="hero-content container">
        <h1>From reservoir<br />to <em>global market.</em></h1>
        <div className="hero-bottom">
          <p>From producing oil and gas to getting fuel to customers, we work across the energy business in Nigeria and around the world.</p>
          <Link className="hero-cta" to="/businesses">Explore our portfolio <span className="round-arrow"><ArrowUpRight size={24} /></span></Link>
        </div>
        <a className="hero-scroll" href="#introduction" aria-label="Explore Blacksand"><ArrowDown size={22} /></a>
      </div>
    </section>
    <section id="introduction" className="section container home-statement">
      <div><h2>Rooted in <em>Nigeria.</em></h2></div>
      <div><p>Blacksand began in Kano as a fuel distributor. Today, our work spans energy production, refining, gas, retail supply and shipping.</p><TextLink to="/company">About Blacksand</TextLink></div>
    </section>
    <section className="home-businesses container">
      <div className="plain-heading"><h2>The work we do</h2><TextLink to="/businesses">View the portfolio</TextLink></div>
      <BusinessCards compact />
    </section>
    <section className="people-feature">
      <Photo name="workers" />
      <div className="people-feature-copy">
        <h2>People &amp; <em>capability.</em></h2>
        <p>Across more than 15 countries, our engineers, plant teams, traders and colleagues keep energy moving every day.</p>
        <TextLink to="/careers">Careers at Blacksand</TextLink>
      </div>
    </section>
    <section className="home-responsibility container">
      <div className="responsibility-title"><h2>Safety, climate<br />&amp; <em>responsibility.</em></h2><TextLink to="/sustainability">How we work</TextLink></div>
      <div className="responsibility-photo">
        <Photo name="forest" />
        <div className="responsibility-note"><p>Process safety &amp; wellbeing</p><Link to="/sustainability/safety" aria-label="Explore safety and wellbeing"><ArrowUpRight size={25} /></Link></div>
      </div>
    </section>
    <section className="home-investors">
      <div className="container investor-banner">
        <div><h2>Built for the <em>long term.</em></h2><p>A clear view of our results, the choices behind them and the risks we manage for the long term.</p></div>
        <TextLink to="/investors">Investor relations</TextLink>
      </div>
    </section>
    <section className="section container">
      <div className="plain-heading"><h2>Perspectives</h2><TextLink to="/perspectives">All briefings</TextLink></div>
      <ArticleCards />
    </section>
  </>;
}
