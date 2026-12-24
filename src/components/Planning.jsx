import QuickInfoBar from './QuickInfoBar';
import { TextLink } from './Artwork';

export default function Planning() {
  return (
    <section className="section container planning">
      <p className="eyebrow">Travel guide</p>
      <h1>
        Getting to <em>Nako</em>
      </h1>
      <QuickInfoBar />
      <div className="routes">
        <div>
          <img alt="The bridge near Khab on the approach to Nako" src="/asset/khab.webp" />
          <TextLink to="/planning#itinerary-builder">Build an itinerary</TextLink>
        </div>
        <div>
          <h3>From Shimla</h3>
          <p>
            Follow NH 5 through Rampur and Kinnaur towards Khab. At the confluence, take NH 505 up the
            switchbacks and follow the village turnoff. Break the journey into stages at lower
            elevations.
          </p>
          <h3>From Spiti</h3>
          <p>
            Follow NH 505 from Kaza through Tabo and Sumdo. If coming from Manali, confirm the seasonal
            crossing at Kunzum before you set out. Check{' '}
            <a href="https://hpkinnaur.nic.in/">district updates</a> and confirm transport locally.
          </p>
          <h3>Permits & altitude</h3>
          <p>
            Foreign visitors need permits in parts of this border region. Review{' '}
            <a href="https://himachaltourism.gov.in/travel-safety-tips/">Himachal Tourism guidance</a>{' '}
            for your route. At over 3,600 metres, allow time to acclimatise and read the{' '}
            <a href="https://wwwnc.cdc.gov/travel/page/travel-to-high-altitudes">
              CDC altitude guidance
            </a>{' '}
            before travelling.
          </p>
        </div>
      </div>
    </section>
  );
}
