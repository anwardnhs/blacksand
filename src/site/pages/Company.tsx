import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { board, executives, facts } from '../content';
import { biography, portraitNames } from '../leadership';
import { PageIntro, Metrics, Reveal, TextLink, Photo, NextPage } from '../components/UI';
import { WorldMap } from '../components/WorldMap';
import { HistoryTimeline } from '../components/HistoryTimeline';

export function Company() {
  return <>
    <PageIntro label="Company" title={<>From Kano to<br /><em>global markets.</em></>}
      text="Blacksand began in Kano in 1952 as a fuel distribution business. It now produces and processes energy, supplies customers and trades across Africa, the Middle East, Europe and Asia." />
    <div className="company-cover"><Photo name="workers" eager /><span>Operations &amp; engineering teams</span></div>
    <section className="section container company-story">
      <h2>Energy at<br /><em>every stage.</em></h2>
      <div>
        <p className="large-copy">We work across the energy journey: producing oil and gas, refining fuels, moving gas, supplying customers and trading products around the world.</p>
        <p>Our corporate headquarters is in Abuja and our operations headquarters are in Lagos. Four operating businesses work across production, refining, gas and power, and trading and shipping.</p>
        <TextLink to="/company/history">Explore our history</TextLink>
      </div>
    </section>
    <section className="container company-facts"><Metrics items={facts} /></section>
    <section className="section container company-links">
      {[
        ['Leadership', 'Board & executive committee', '/company/leadership'],
        ['Governance', 'Board oversight & accountability', '/company/governance'],
        ['Footprint', 'Global operating presence', '/company/global-presence'],
      ].map(([label, title, path]) => <Link key={path} to={path}><span>{label}</span><h2>{title}</h2><ArrowUpRight /></Link>)}
    </section>
    <section className="company-archive"><Photo name="history" /><div>
      <h2>Our founder</h2><p>Fadil Umar started Blacksand Oil Company Limited in Kano in 1952, building a fuel distribution and transport business that grew with Nigeria.</p>
      <TextLink to="/company/founder">Read the founder profile</TextLink>
    </div></section>
  </>;
}

type Person = { name: string; title: string };

function Portrait({ person, className = '' }: { person: Person; className?: string }) {
  return <img className={'portrait ' + className} src={'/media/' + (portraitNames[person.name] || 'ayomide') + '-portrait.jpg'}
    alt={person.name} loading="lazy" width="700" height="875" />;
}

export function Leadership() {
  const [group, setGroup] = useState('board');
  const people = group === 'board' ? board : executives;
  const [selected, setSelected] = useState<Person | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (selected) dialog.current?.showModal(); }, [selected]);
  const lead = people[0];
  return <>
    <PageIntro label="Leadership" title={<>Board &amp; <em>executive team.</em></>}
      text="Meet the directors who oversee the company and the executives responsible for its businesses." />
    <section className="container leadership-section">
      <div className="segmented" aria-label="Leadership group">
        {[['board', 'Board of directors'], ['executive', 'Executive team']].map(([key, label]) =>
          <button key={key} aria-pressed={group === key} onClick={() => setGroup(key)}>{label}</button>)}
      </div>
      <div className="lead-feature" key={group}>
        <Portrait person={lead} />
        <div><p className="person-role">{lead.title}</p><h2>{lead.name}</h2>{biography(lead).map(p => <p key={p}>{p}</p>)}</div>
      </div>
      <div className="portrait-grid">{people.slice(1).map(person =>
        <Reveal key={person.name}><article className="portrait-card">
          <button onClick={() => setSelected(person)} aria-label={'Read ' + person.name + ' profile'}>
            <div className="portrait-image"><Portrait person={person} /><span className="portrait-open"><ArrowUpRight size={25} /></span></div>
            <h2>{person.name}</h2><p>{person.title}</p>
          </button>
        </article></Reveal>)}</div>
    </section>
    <dialog className="profile-dialog" ref={dialog} onClose={() => setSelected(null)}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }} aria-labelledby="profile-name">
      {selected && <div className="profile-inner">
        <button className="profile-close icon-button" onClick={() => dialog.current?.close()} aria-label="Close profile"><X /></button>
        <Portrait person={selected} />
        <div className="profile-copy"><p className="person-role">{selected.title}</p><h2 id="profile-name">{selected.name}</h2>
          {biography(selected).map(p => <p key={p}>{p}</p>)}</div>
      </div>}
    </dialog>
    <NextPage to="/company/governance" title="Corporate governance" link="How we are governed" />
  </>;
}

export function Governance() {
  return <>
    <PageIntro label="Governance" title={<>Board oversight &amp; <em>accountability.</em></>}
      text="The Board reviews major decisions, financial reporting, business risks and the company’s responsibilities to shareholders and the communities where it operates." />
    <section className="governance-statement container">
      <h2>Board responsibilities</h2>
      <p>The Board reviews large investments, business risks, financial controls and performance. Its committees provide closer oversight of audit, governance and safety.</p>
    </section>
    <section className="container governance-rows">
      {[
        ['Company plans & investments', 'The Board reviews the company’s plans, major investments and approach to returns over time.'],
        ['Financial controls & business risks', 'Audit and risk committees review financial reporting, controls and the main risks facing the business.'],
        ['Safety, integrity & communities', 'The Board also reviews safety, emissions, ethical conduct and the company’s relationships with host communities.'],
      ].map(([title, body]) => <div key={title}><h2>{title}</h2><p>{body}</p></div>)}
    </section>
    <section className="section container split-copy"><h2>Board of directors</h2><div>
      <p>Review the profiles and mandates of the independent and executive directors serving on the Blacksand Plc Board.</p><TextLink to="/company/leadership">View the board</TextLink>
    </div></section>
    <NextPage to="/contact?topic=investors" title="Governance enquiries" link="Contact the team" />
  </>;
}

export function History() {
  return <><HistoryTimeline /><NextPage to="/company" title="Company overview" link="About the company" /></>;
}

export function Founder() {
  return <>
    <PageIntro label="Founder" title={<>Fadil <em>Umar.</em></>} text="Founder, Blacksand Oil Company Limited (1952)." />
    <section className="section container founder-layout">
      <div className="founder-type"><span>1952</span><p>Year established</p></div>
      <div className="prose"><h2>Foundations built in Kano</h2>
        <p>Fadil Umar established Blacksand Oil Company Limited in Kano State in 1952, building a dependable fuel distribution and transport enterprise that served northern Nigeria’s post-war commercial growth.</p>
        <p>Guided by a conviction that indigenous enterprises should participate across the energy business, he led the group into strategic storage infrastructure and secured its inaugural onshore exploration licence in the Niger Delta Basin in 1978.</p>
        <p>Subsequent leaders, including Bashir Danladi and Group CEO Samuel Esenbhalu, carried that mandate forward into deepwater production, international refining, LNG export, and dual public-market listings. Anwar Alhassan joined as Chairman in 2020.</p>
        <TextLink to="/company/history">Explore our full history</TextLink>
      </div>
    </section>
    <NextPage to="/company/leadership" title="Current leadership" link="Meet the team" />
  </>;
}

export function GlobalPresence() {
  return <><WorldMap /><NextPage to="/businesses" title="Operating businesses" link="Our businesses" /></>;
}
