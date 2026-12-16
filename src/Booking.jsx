import { useState } from 'react';
import Calendar, { fmt } from './Calendar';
import { Art } from './Cards';
import { inr } from './data';
const Field = ({ label, ...p }) => <label className="d-block mb-3">{label}<input className="form-control" required {...p} /></label>;
export default function Booking({ item, user, setUser }) {
  const [step, setStep] = useState(user ? 'details' : 'login');
  const [data, setData] = useState({ qty: item.price < 100 ? 100 : 1 });
  const [date, setDate] = useState(null);
  const [method, setMethod] = useState('UPI');
  const [error, setError] = useState('');
  const total = item.price * data.qty;
  const submit = (e) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.target));
    setError('');
    if (step === 'login') { setUser(v.email); setStep('details'); }
    else if (step === 'details') {
      if (!date) return setError('Choose an event date on the calendar.');
      setData({ ...v, qty: +v.qty }); setStep('payment');
    } else { setData({ ...data, id: 'WKC' + Date.now().toString().slice(-6) }); setStep('done'); }
  };
  return (
    <div className="panel">
      <Art item={item} /><h2>{item.name}</h2>
      {step === 'done' ? (
        <>
          <h3>Booking confirmed</h3>
          <dl>{Object.entries({ 'Booking ID': data.id, Name: data.name, Email: user, Phone: data.phone, Venue: data.venue, 'Event date': fmt(date), Quantity: data.qty, Payment: method, 'Amount paid': inr(total) }).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <a className="buy" href="#home">Back to Home</a>
        </>
      ) : (
        <form onSubmit={submit} key={step}>
          {step === 'login' && <><h3>Login</h3><Field label="Email" name="email" type="email" /><Field label="Password" name="password" type="password" minLength={6} /></>}
          {step === 'details' && <><h3>Customer details</h3><Field label="Full name" name="name" defaultValue={data.name} /><Field label="Mobile number" name="phone" type="tel" pattern="[6-9][0-9]{9}" title="10-digit mobile number" /><Field label="Venue / delivery address" name="venue" /><Field label="Quantity" name="qty" type="number" min={item.price < 100 ? 50 : 1} defaultValue={data.qty} />
            <p className="mb-1">Event date: <b>{date ? fmt(date) : 'not selected'}</b></p><Calendar value={date} onChange={setDate} /></>}
          {step === 'payment' && <><h3>Payment gateway (demo)</h3><p>Amount: <b>{inr(total)}</b></p>
            {['UPI', 'Card', 'Net Banking'].map((m) => <label className="me-3 mb-3" key={m}><input type="radio" checked={method === m} onChange={() => setMethod(m)} /> {m}</label>)}
            {method === 'UPI' && <Field label="UPI ID" placeholder="name@bank" pattern=".+@.+" />}
            {method === 'Card' && <><Field label="Test card number" inputMode="numeric" pattern="[0-9]{16}" /><Field label="Expiry (MM/YY)" pattern="(0[1-9]|1[0-2])/[0-9]{2}" /><Field label="CVV" type="password" pattern="[0-9]{3}" /></>}
            {method === 'Net Banking' && <select className="form-select mb-3" required aria-label="Bank"><option value="">Choose bank</option><option>SBI</option><option>HDFC</option><option>ICICI</option></select>}</>}
          {error && <p className="text-danger" role="alert">{error}</p>}
          <button className="buy w-100">{step === 'login' ? 'Login' : step === 'details' ? 'Continue to payment' : 'Pay ' + inr(total)}</button>
        </form>
      )}
    </div>
  );
}
