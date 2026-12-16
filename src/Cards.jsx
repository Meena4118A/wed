import { inr } from './data';
export const Art = ({ item }) => item.art
  ? <div className={'art ' + item.id[0]} role="img" aria-label={item.name}><span>{item.art}</span><b>{item.name}</b><small>You are invited</small></div>
  : <img src={`img/${item.id}.jpg`} alt={item.name} />;
export default function Cards({ items }) {
  return (
    <div className="row g-4">
      {items.map((c) => (
        <div className="col-12 col-sm-6 col-lg-3" key={c.id}>
          <a className="tile" href={'#book/' + c.id}>
            <Art item={c} /><h3>{c.name}</h3>
            <p>{inr(c.price)}{c.price < 100 && ' per card'}</p><span className="buy">Buy Now</span>
          </a>
        </div>
      ))}
    </div>
  );
}
