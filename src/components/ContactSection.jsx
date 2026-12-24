import { useOutletContext } from 'react-router-dom';
import { Arrow, TextLink } from './Artwork';

export default function ContactSection() {
  const ask = useOutletContext();
  return (
    <section className="section container guide">
      <div>
        <p className="eyebrow">Visitor contacts</p>
        <h1>
          Local <em>resources</em>
        </h1>
        <p className="prose">
          This is an independent travel guide. For permits and current road information, contact the
          district administration. For reservations, speak directly with your host.
        </p>
        <button className="btn-primary" onClick={ask}>
          Ask NakoGuide <Arrow angle={-45} size={18} />
        </button>
      </div>
      <div>
        <a href="https://himachaltourism.gov.in/contact/">
          Himachal Tourism <Arrow angle={-45} />
        </a>
        <a href="https://hpkinnaur.nic.in/">
          Kinnaur district <Arrow angle={-45} />
        </a>
        <a href="https://online.hrtchp.com/">
          HRTC bus bookings <Arrow angle={-45} />
        </a>
        <TextLink to="/stays">Find your host</TextLink>
        <TextLink to="/faq">Travel FAQs</TextLink>
      </div>
    </section>
  );
}
