import { Link } from 'react-router-dom';
import { ArrowDownRight } from 'lucide-react';
import { milestones } from '../content';
import './history-timeline.css';

const eras = [
  {
    start: 1952,
    end: 1982,
    title: 'Foundations in Nigeria',
    summary: 'From petroleum distribution in Kano, Blacksand secured its first Niger Delta exploration licence and commissioned strategic national storage infrastructure in Kaduna.',
    markerY: 66,
  },
  {
    start: 1991,
    end: 2007,
    title: 'Public listing & integration',
    summary: 'Listing on the Nigerian Stock Exchange and breakthrough deepwater discovery paved the way for dedicated trading, LNG export, and petrochemical platforms.',
    markerY: 52,
  },
  {
    start: 2012,
    end: 2019,
    title: 'Continental & global scale',
    summary: 'Major investments in Angola deepwater production and the US$2.0 billion Fujairah refining complex culminated in adopting the Blacksand Plc identity.',
    markerY: 39,
  },
  {
    start: 2020,
    end: 2024,
    title: 'Dual-listed energy corridors',
    summary: 'With Dr. Zainab Audu-Nunghe as Chairman, Blacksand achieved a London secondary listing (LSE: BLSD), expanded West African gas infrastructure, and partnered with RIMCO Limited on marine logistics.',
    markerY: 26,
  },
];

const markers = eras.map(({ markerY }, index) => ({ x: 125 + index * 250, y: markerY * 2.2 }));
const route = [{ x: 0, y: 159 }, ...markers, { x: 1000, y: 43 }].reduce((path, point, index, points) => {
  if (index === 0) return `M ${point.x} ${point.y}`;
  const previous = points[index - 1];
  const middle = (previous.x + point.x) / 2;
  return `${path} C ${middle} ${previous.y} ${middle} ${point.y} ${point.x} ${point.y}`;
}, '');

export function HistoryTimeline() {
  return <>
    <section className="history-hero" aria-labelledby="history-title">
      <div className="container history-hero-inner">
        <nav className="history-crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span>
          <Link to="/company">Company</Link><span aria-hidden="true">/</span>
          <span aria-current="page">History</span>
        </nav>
        <div className="history-heading">
          <h1 id="history-title">Seven decades of <em>energy.</em></h1>
          <p>Trace the milestones from petroleum distribution in Kano in 1952 to integrated operations across Africa, the Middle East, Europe, and Asia.</p>
        </div>
        <nav className="history-eras" aria-label="Jump to a period in Blacksand’s history">
          <svg viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <pattern id="history-grid" width="12.5" height="12.5" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="1" fill="#899878" opacity=".45" />
              </pattern>
              <linearGradient id="history-light">
                <stop stopColor="#899878" />
                <stop offset=".58" stopColor="#e4e6c3" />
                <stop offset="1" stopColor="#a6b397" />
              </linearGradient>
            </defs>
            <rect width="1000" height="220" fill="url(#history-grid)" />
            {markers.map(({ x, y }) => <path key={x} d={`M ${x} ${y} V 220`}
              stroke="#899878" strokeOpacity=".6" strokeDasharray="3 6" vectorEffect="non-scaling-stroke" />)}
            <path d={route} fill="none" stroke="#899878" strokeWidth="14" opacity=".14" vectorEffect="non-scaling-stroke" />
            <path d={route} fill="none" stroke="url(#history-light)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          {eras.map((era, index) => <a className="history-era-link" key={era.start} href={`#history-${era.start}`}
            style={{ left: `${markers[index].x / 10}%`, top: `${era.markerY}%` }}
            aria-label={`${era.start} to ${era.end}: ${era.title}`}>
            <span className="history-era-marker" aria-hidden="true" />
            <span className="history-era-label">{era.start}<ArrowDownRight size={15} aria-hidden="true" /></span>
            <span className="history-era-caption">{era.title}</span>
          </a>)}
        </nav>
      </div>
    </section>
    <div className="container history-chapters">
      {eras.map(era => <section className="history-chapter" id={`history-${era.start}`} key={era.start}
        aria-labelledby={`history-heading-${era.start}`}>
        <div className="history-chapter-intro">
          <p className="history-range">{era.start}–{era.end}</p>
          <h2 id={`history-heading-${era.start}`}>{era.title}</h2>
          <p>{era.summary}</p>
        </div>
        <ol className="history-milestones" role="list">
          {milestones.filter(({ year }) => Number(year) >= era.start && Number(year) <= era.end)
            .map(({ year, title, description }) => <li className="history-milestone" key={`${year}-${title}`}>
              <time dateTime={year}>{year}</time>
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>)}
        </ol>
      </section>)}
    </div>
  </>;
}
