import React, { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons';
import emblem from '../assets/emblem.png';
import DriveScene from './DriveScene';
import { vehicles, vehicleGroups } from './vehicles';
import vehiclePhotos from './vehiclePhotos.json';

const services = [
  { title: 'Airport pickup', icon: 'plane', description: 'Arrange a ride from the airport to your destination.' },
  { title: 'Airport drop', icon: 'plane', description: 'Plan your trip to the airport for your next flight.' },
  { title: 'Outstation trips', icon: 'route', description: 'Enquire about travel beyond the city.' },
  { title: 'Local packages', icon: 'car', description: 'Plan a local trip with a package suited to your day.' }
];

function Eyebrow({ children }) {
  return <div className="eyebrow"><span />{children}</div>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const onKey = event => { if (event.key === 'Escape') setMenuOpen(false); };
    let frame = 0;
    const updateSection = () => {
      frame = 0;
      let current = 'home';
      for (const id of ['fleet', 'services', 'about', 'contact']) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 150) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateSection);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  const links = [['home', 'Home'], ['fleet', 'Our fleet'], ['services', 'Services'], ['about', 'About us'], ['contact', 'Contact']];
  return <>
    <div className="topbar">
      <div className="wrap topbar-inner">
        <span>Car travel &amp; trip enquiries</span>
        <a href="tel:+919606071592"><Icon name="phone" /> +91 96060 71592</a>
      </div>
    </div>
    <header className="header">
      <div className="wrap nav">
        <a className="brand" href="#home" aria-label="Sri Chowdeshwari Travels home" onClick={() => { setActive('home'); setMenuOpen(false); }}>
          <img src={emblem} alt="" />
          <span>Sri Chowdeshwari<small>TRAVELS</small></span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}><Icon name="menu" /></button>
        <nav id="navigation" aria-label="Main navigation" className={menuOpen ? 'open' : ''}>
          {links.map(([id, label]) => <a key={id} href={'#' + id} className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined} onClick={() => { setActive(id); setMenuOpen(false); }}>{label}</a>)}
          <a className="nav-cta" href="#enquiry" onClick={() => setMenuOpen(false)}><Icon name="calendar" /> Plan a trip</a>
        </nav>
      </div>
    </header>
  </>;
}

function Hero() {
  return <section className="hero wrap" aria-labelledby="hero-title">
    <DriveScene />
    <div className="hero-copy">
      <Eyebrow>ANDHRA PRADESH CAR TRAVEL</Eyebrow>
      <h1 id="hero-title">Travel in comfort.<br /><em>Every mile.</em></h1>
      <p>From family outings to outstation journeys, find the right ride for your next trip.</p>
      <div className="hero-actions">
        <a className="button primary" href="#fleet">Explore our fleet <Icon name="arrow" /></a>
        <a className="button secondary" href="#enquiry"><Icon name="calendar" /> Plan a trip</a>
      </div>
      <div className="hero-meta">
        <span><Icon name="clock" /> Available 24/7</span>
        <span><Icon name="pin" /> Andhra Pradesh</span>
      </div>
    </div>
  </section>;
}

function localToday() {
  const date = new Date();
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

function Enquiry({ selectedCar, setSelectedCar, typeRef }) {
  const [quoteUrl, setQuoteUrl] = useState('');
  useEffect(() => { setQuoteUrl(''); }, [selectedCar]);
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const destination = String(data.get('destination')).trim();
    if (!destination) {
      form.elements.destination.setCustomValidity('Please enter a destination.');
      form.elements.destination.reportValidity();
      return;
    }
    const message = [
      'Hello Sri Chowdeshwari Travels, I would like a travel quote.',
      'Trip type: ' + data.get('type'),
      'Pickup date: ' + data.get('date'),
      'Destination: ' + destination,
      'Vehicle: ' + (selectedCar || 'Please suggest an available vehicle')
    ].join('\n');
    const url = 'https://wa.me/919606071592?text=' + encodeURIComponent(message);
    setQuoteUrl(url);
    window.open(url, '_blank', 'noopener');
  }
  return <section className="enquiry wrap" id="enquiry" aria-labelledby="enquiry-title">
    <div className="enquiry-heading">
      <div className="enquiry-icon"><Icon name="route" /></div>
      <div><h2 id="enquiry-title">Plan your journey</h2><p>Share your trip details for a quick enquiry.</p></div>
    </div>
    <form id="trip-form" onSubmit={submit} onChange={() => setQuoteUrl('')}>
      <label>Trip type<select name="type" required defaultValue="" ref={typeRef}>
        <option value="">Select trip type</option>
        {['Outstation', 'Local package', 'Airport pickup', 'Airport drop', 'Wedding travel', 'Other'].map(type => <option key={type}>{type}</option>)}
      </select></label>
      <label>Pickup date<input name="date" type="date" min={localToday()} required /></label>
      <label>Destination<input name="destination" placeholder="Enter destination" required maxLength={120} onInput={event => event.currentTarget.setCustomValidity('')} /></label>
      <button className="button primary" type="submit">Get a quote <Icon name="arrow" /></button>
    </form>
    {selectedCar && <div className="selected-car"><span>Selected vehicle · {selectedCar}</span><button type="button" onClick={() => { setSelectedCar(''); setQuoteUrl(''); }}>Remove</button></div>}
    {quoteUrl && <div className="quote-result" role="status"><a href={quoteUrl} target="_blank" rel="noopener">Send enquiry to Suman on WhatsApp ↗</a></div>}
  </section>;
}

function Fleet({ onSelect }) {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [limit, setLimit] = useState(9);
  const filtered = vehicles.filter(vehicle =>
    (category === 'All' || vehicle.category === category) &&
    vehicle.name.toLowerCase().includes(search.trim().toLowerCase())
  );
  return <section className="fleet section wrap" id="fleet">
    <div className="section-heading">
      <div><Eyebrow>ANDHRA PRADESH FLEET</Eyebrow><h2>Choose your ride</h2></div>
      <p>Explore {vehicles.length} models across seven categories and enquire for availability.</p>
    </div>
    <div className="fleet-tools">
      <div className="category-filters" aria-label="Filter by vehicle category">
        {['All', ...vehicleGroups.map(group => group.category)].map(item =>
          <button key={item} type="button" className={category === item ? 'chosen' : ''} aria-pressed={category === item} onClick={() => { setCategory(item); setLimit(9); }}>{item}</button>
        )}
      </div>
      <label className="fleet-search">Search vehicles
        <input type="search" placeholder="e.g. Creta" value={search} onChange={event => { setSearch(event.target.value); setLimit(9); }} />
      </label>
    </div>
    <p className="result-count" aria-live="polite">Showing {Math.min(limit, filtered.length)} of {filtered.length} models</p>
    <div className="fleet-grid expanded-fleet">
      {filtered.slice(0, limit).map(vehicle => {
        const photo = vehiclePhotos[vehicle.name];
        return <article className="car-card" key={vehicle.name}>
          <div className={'car-image photo-image' + (vehicle.name === 'Mahindra Marazzo' ? ' contain-photo' : '')}>
            <span className="category">{vehicle.category}</span>
            {photo ? <img src={import.meta.env.BASE_URL + photo.file.replace(/^\//, '')} alt={vehicle.name} loading="lazy" /> :
              <div className="photo-placeholder"><Icon name="car" /><span>Photo pending</span></div>}
          </div>
          <div className="card-content">
            <div><h3>{vehicle.name}</h3>
              {photo && <div className="photo-credit">
                Photo by <a href={photo.source} target="_blank" rel="noopener">{photo.author}</a> · {photo.licenseUrl ?
                  <a href={photo.licenseUrl} target="_blank" rel="noopener">{photo.license}</a> : photo.license}
              </div>}
            </div>
            <button type="button" className="enquire-car" onClick={() => onSelect(vehicle.name)}>Enquire <Icon name="arrow" /></button>
          </div>
        </article>;
      })}
    </div>
    {!filtered.length && <p className="empty-fleet">No matching vehicles. Try another search or category.</p>}
    {limit < filtered.length && <div className="load-more"><button className="button secondary" type="button" onClick={() => setLimit(limit + 9)}>Show more vehicles <Icon name="arrow" /></button></div>}
  </section>;
}

function Services() {
  return <section className="services" id="services">
    <div className="wrap section">
      <Eyebrow>TRAVEL SERVICES</Eyebrow>
      <h2>Journeys for every occasion</h2>
      <p className="intro">Tell us what you need and we’ll help you plan your ride.</p>
      <div className="service-grid">
        {services.map(service => <article key={service.title}>
          <div className="service-icon"><Icon name={service.icon} /></div>
          <h3>{service.title}</h3><p>{service.description}</p>
        </article>)}
      </div>
      <p className="service-note">Service availability and fares are confirmed directly by the travels team.</p>
    </div>
  </section>;
}

function About() {
  return <section className="about wrap section" id="about">
    <div className="about-panel">
      <div>
        <Eyebrow>ABOUT US</Eyebrow>
        <h2>Sri Chowdeshwari Travels</h2>
        <p>We help you plan car journeys across Andhra Pradesh, from airport pickups and drops to outstation trips and local packages. Explore our vehicle catalogue and contact our team to discuss your travel plans.</p>
        <a className="button primary" href="#contact">Contact our team <Icon name="arrow" /></a>
      </div>
      <div className="availability"><Icon name="calendar" /><strong>Available 24/7</strong><span>Call us to discuss your trip</span></div>
    </div>
  </section>;
}

function Footer() {
  return <footer>
    <div className="wrap footer-main">
      <div className="footer-brand"><img src={emblem} alt="" /><h2>Sri Chowdeshwari Travels</h2><p>Car travel across Andhra Pradesh</p><strong className="footer-available">Available 24/7</strong></div>
      <div><h3>Our services</h3>{services.map(service => <a key={service.title} href="#services">{service.title}</a>)}</div>
      <div><h3>Contact</h3>
        <a href="tel:+919606071592">Suman · +91 96060 71592</a>
        <a href="tel:+919738747973">Jagadeesh · +91 97387 47973</a>
        <a href="mailto:shrichowdeshwari26@gmail.com">shrichowdeshwari26@gmail.com</a>
      </div>
    </div>
    <div className="wrap footer-inner"><span>© {new Date().getFullYear()} Sri Chowdeshwari Travels</span><a href="#home">Back to top ↑</a></div>
  </footer>;
}

function Contact() {
  const contacts = [{ name: 'Suman', phone: '9606071592', display: '+91 96060 71592' }, { name: 'Jagadeesh', phone: '9738747973', display: '+91 97387 47973' }];
  return <section className="contact wrap section" id="contact">
    <Eyebrow>GET IN TOUCH</Eyebrow>
    <h2>Contact Sri Chowdeshwari Travels</h2>
    <p>Call or send a WhatsApp enquiry to discuss your journey.</p>
    <div className="contact-grid">
      {contacts.map(contact => <div key={contact.name}>
        <strong>{contact.name}</strong>
        <a href={'tel:+91' + contact.phone}><Icon name="phone" />{contact.display}</a>
        <a className="text-link" href={'https://wa.me/91' + contact.phone} target="_blank" rel="noopener">WhatsApp {contact.name} ↗</a>
      </div>)}
      <div><strong>Email</strong><a href="mailto:shrichowdeshwari26@gmail.com"><Icon name="mail" />shrichowdeshwari26@gmail.com</a></div>
    </div>
  </section>;
}

export default function App() {
  const [selectedCar, setSelectedCar] = useState('');
  const typeRef = useRef(null);
  function selectCar(name) {
    setSelectedCar(name);
    document.getElementById('enquiry').scrollIntoView({ behavior: 'smooth' });
    typeRef.current?.focus({ preventScroll: true });
  }
  return <>
    <Header />
    <main id="home">
      <Hero />
      <Enquiry selectedCar={selectedCar} setSelectedCar={setSelectedCar} typeRef={typeRef} />
      <Fleet onSelect={selectCar} />
      <Services />
      <About />
      <Contact />
    </main>
    <Footer />
  </>;
}
