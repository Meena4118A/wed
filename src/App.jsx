import { useEffect, useState } from 'react';
import Cards from './Cards';
import Booking from './Booking';
import { tabs, lists, all } from './data';
const hero = ['Hindu', 'Christian', 'Muslim', 'Interfaith'];
const reviews = [['James', 'Absolutely beautiful invites!', 'We were blown away by the quality and elegance of our wedding invitations.'], ['Harshitha', 'Customized to perfection', 'Colors, fonts, wording: everything was exactly how we imagined.'], ['Santhosh', 'Great quality at a great price', 'We were on a tight budget, and these invites were affordable and stylish.']];
const Section = ({ title, children }) => <section className="container py-5"><h2>{title}</h2>{children}</section>;
const Home = () => (
  <>
    <div className="row g-2 m-0">{hero.map((h, i) => <div className="col-12 col-sm-6 col-lg-3" key={h}><a className="hero" href="#wedding"><img src={`img/h${i + 1}.jpg`} alt={h + ' wedding'} /><p>{h} Invitation Collections</p><span className="buy">Buy Now</span></a></div>)}</div>
    <Section title="WEDDING CARDS"><Cards items={lists.wedding} /></Section>
    <Section title="Simple and Affordable Wedding Cards"><Cards items={lists.simple} /></Section>
    <Section title="Theme Based Invitation"><Cards items={lists.theme} /></Section>
    <Section title="WHAT CLIENT SAY ABOUT US"><div className="row g-4">{reviews.map(([n, t, x], i) => <div className="col-md-4" key={n}><div className="review"><img src={`img/u${i + 1}.jpg`} alt={n} /><h3>{n}</h3><h4>{t}</h4><p>{x}</p></div></div>)}</div></Section>
  </>
);
export default function App() {
  const [hash, setHash] = useState(location.hash);
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState('');
  useEffect(() => {
    const go = () => { setHash(location.hash); setOpen(false); scrollTo(0, 0); };
    addEventListener('hashchange', go);
    return () => removeEventListener('hashchange', go);
  }, []);
  const [page, id] = (hash.slice(1) || 'home').split('/');
  const item = page === 'book' && all.find((c) => c.id === id);
  const items = page === 'services' ? all : page === 'wedding' ? [...lists.wedding, ...lists.simple] : lists[page];
  return (
    <>
      <header>
        <a className="logo" href="#home"><small>Cherish By</small> Wed Knot Craft</a>
        <button className="btn d-lg-none" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
        <nav className={open ? 'open' : ''}>{Object.entries(tabs).map(([k, v]) => <a key={k} href={'#' + k} className={page === k ? 'on' : ''}>{v}</a>)}</nav>
      </header>
      <main>{item ? <Booking key={id} item={item} user={user} setUser={setUser} /> : items ? <Section title={tabs[page]}><Cards items={items} /></Section> : <Home />}</main>
      <footer>Wed Knot Craft</footer>
    </>
  );
}
