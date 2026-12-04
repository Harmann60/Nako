import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { trackEvent } from '../utils/analytics';

const SEASON_META = {
  springSummer: {
    label: 'Summer & Rain-Shadow (May–Aug)',
    advisory: 'Emerald Nako Lake, green willows, and open Spiti passes (6°C–20°C). Nako stays mostly dry even in July–August.',
    packing: [
      'Broken-in hiking shoes for scree',
      'Fleece + windproof shell jacket',
      'SPF 50 sunscreen & UV sunglasses',
      'Reusable 2L water bottle (high altitude)',
      'Cash from Reckong Peo / Pooh ATM',
    ],
  },
  autumn: {
    label: 'Golden Autumn (Sep–Oct)',
    advisory: 'Golden poplar groves and crystal-clear views of Reo Purgyil (2°C–15°C). Pack warm down layers for crisp mornings.',
    packing: [
      'Packable down jacket',
      'Sturdy trail / walking shoes',
      'Thermal base layers for night',
      'Camera + extra battery (cold drains cells)',
      'Cash & ID / ILP for Sumdo checkpost',
    ],
  },
  winter: {
    label: 'Winter Freeze (Nov–Apr)',
    advisory: 'Sub-zero nights (-15°C to 4°C) and a frozen Nako Lake. Verify NH5 snow clearance; 4x4 or snow chains advised.',
    packing: [
      'Heavy insulated down parka & woolens',
      'Thermal base layers (top & bottom)',
      'Waterproof snow boots & wool socks',
      'Gloves, beanie & high-altitude lip balm',
      'Power bank + basic AMS/cold kit',
    ],
  },
};

function buildItinerary(days, season, style) {
  const isWinter = season === 'winter';
  const tashigangNote = isWinter
    ? 'Gentle morning snow walk around Nako Lake & upper prayer-flag ridge (avoid high scree in deep snow).'
    : 'Early 7:30 AM ridge hike above Nako terraces toward Tashigang (3,850m) facing Reo Purgyil.';

  const day1 = {
    day: 'Day 1',
    title: 'Arrive via Khab Sangam & Acclimatize at 3,625m',
    slots: [
      {
        time: 'Afternoon',
        activity: 'Climb the Ka loops from Khab Sangam, check into your Nako stay, and hydrate with hot butter tea.',
        link: { to: '/stays', label: 'Browse Stays' },
      },
      {
        time: 'Late Afternoon',
        activity: 'Take a slow clockwise kora around Nako Lake under the willow trees and visit the Padmasambhava shrines.',
        link: { to: '/experiences/nako-lake', label: 'Nako Lake Guide' },
      },
      {
        time: 'Sunset',
        activity: 'Watch golden alpenglow illuminate Reo Purgyil (6,816m) from the upper village terrace.',
      },
    ],
  };

  const day2 =
    style === 'culture'
      ? {
          day: 'Day 2',
          title: 'Lotsawa Lhakhang Monastery & Mud-Brick Village',
          slots: [
            {
              time: 'Morning',
              activity: 'Explore the 11th-century Nako Monastery complex founded by Rinchen Zangpo and its Vairocana mandala murals.',
              link: { to: '/experiences/nako-monastery', label: 'Monastery Guide' },
            },
            {
              time: 'Afternoon',
              activity: 'Wander Nako’s stone-and-mud-brick lanes, barley terraces, and ancient water channels.',
              link: { to: '/events', label: 'Cultural Calendar' },
            },
            {
              time: 'Evening',
              activity: 'Home-cooked Hangrang dinner (thukpa, tingmo, buckwheat rotis) at your homestay.',
            },
          ],
        }
      : {
          day: 'Day 2',
          title: 'Tashigang Ridge Walk & Monastery Heritage',
          slots: [
            {
              time: 'Morning',
              activity: tashigangNote,
              link: { to: '/experiences/tashigang-gompa', label: 'Tashigang Guide' },
            },
            {
              time: 'Afternoon',
              activity: 'Rest and explore the four 11th-century mud-brick temples of Lotsawa Lhakhang Monastery.',
              link: { to: '/experiences/nako-monastery', label: 'Monastery Guide' },
            },
            {
              time: 'Evening',
              activity: 'Stargazing by Nako Lake under crystal-clear trans-Himalayan skies.',
            },
          ],
        };

  const day3 = {
    day: 'Day 3',
    title: 'Sunrise Lake Reflections & Onward Journey',
    slots: [
      {
        time: 'Sunrise',
        activity: 'Catch mirror-still reflections of Reo Purgyil on Nako Lake before the morning breeze rises.',
      },
      {
        time: 'Morning',
        activity:
          style === 'culture'
            ? 'Spin the brass prayer wheels at the northern lake shore and pick up local seabuckthorn tea.'
            : 'Short walk to the upper helipad ridge for a final panoramic sweep of Hangrang Valley.',
      },
      {
        time: 'Afternoon',
        activity: 'Continue north via Sumdo toward Spiti Valley (Tabo & Kaza) or descend via Khab Sangam toward Kalpa.',
        link: { to: '/planning', label: 'Route Details' },
      },
    ],
  };

  const day4 = {
    day: 'Day 4',
    title: 'Gue Mummy & Tabo Monastery Excursion (Spiti Gate)',
    slots: [
      {
        time: 'Morning',
        activity: 'Cross the Sumdo checkpost into Spiti Valley and detour to Gue village (500-year-old preserved monk mummy).',
      },
      {
        time: 'Afternoon',
        activity: 'Visit Tabo Monastery (founded 996 CE — "Ajanta of the Himalayas") and its ancient mud-brick caves.',
      },
      {
        time: 'Evening',
        activity: 'Return to Nako before dusk or stay overnight in Tabo along the Spiti circuit.',
      },
    ],
  };

  const day5 = {
    day: 'Day 5',
    title: 'Khab Sangam, Pooh & Kinnaur Return',
    slots: [
      {
        time: 'Morning',
        activity: 'Descend the 32 Ka loops switchbacks and pause at Khab Sangam where the Spiti and Sutlej rivers meet.',
        link: { to: '/experiences/khab-hangrang', label: 'Khab Sangam Guide' },
      },
      {
        time: 'Midday',
        activity: 'Stop at Pooh or Reckong Peo for lunch, fuel, and fresh Kinnauri apples or chilgoza pine nuts.',
      },
      {
        time: 'Afternoon',
        activity: 'Continue along NH5 toward Kalpa, Rampur, or Shimla.',
      },
    ],
  };

  if (days === 2) return [day1, day2];
  if (days === 5) return [day1, day2, day3, day4, day5];
  return [day1, day2, day3];
}

export default function ItineraryBuilder() {
  const [days, setDays] = useState(3);
  const [season, setSeason] = useState('autumn');
  const [style, setStyle] = useState('balanced');
  const [checkedItems, setCheckedItems] = useState({});
  const [copied, setCopied] = useState(false);

  const seasonInfo = SEASON_META[season];
  const itinerary = useMemo(() => buildItinerary(days, season, style), [days, season, style]);

  const packedCount = seasonInfo.packing.filter((item) => checkedItems[`${season}-${item}`]).length;

  const toggleItem = (item) => {
    const key = `${season}-${item}`;
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCopy = async () => {
    const lines = [
      `Nako ${days}-Day Itinerary (${seasonInfo.label})`,
      seasonInfo.advisory,
      '',
      ...itinerary.flatMap((d) => [
        `${d.day}: ${d.title}`,
        ...d.slots.map((s) => `  - [${s.time}] ${s.activity}`),
        '',
      ]),
      'Packing Checklist:',
      ...seasonInfo.packing.map((item) => `  [ ] ${item}`),
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      trackEvent('itinerary_copied', { days, season, style });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="itinerary-builder" className="section" style={{ backgroundColor: 'var(--bg-surface)' }}>
      <div className="container">
        <div className="itinerary-header">
          <div>
            <span className="section-eyebrow">Interactive Planner</span>
            <h2 className="text-gradient">Build Your Nako Itinerary.</h2>
            <p className="subtitle">Customize your trip length, season, and pace to get a ready-to-use Himalayan plan.</p>
          </div>
          <button type="button" className="btn-outline" onClick={handleCopy}>
            {copied ? '✓ Itinerary Copied' : 'Copy Plan'}
          </button>
        </div>

        <div className="itinerary-controls">
          <div className="itinerary-control-group">
            <span className="itinerary-control-label">Duration</span>
            <div className="itinerary-pills" role="group" aria-label="Trip duration">
              {[2, 3, 5].map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`itinerary-pill ${days === d ? 'active' : ''}`}
                  onClick={() => setDays(d)}
                >
                  {d} Days
                </button>
              ))}
            </div>
          </div>

          <div className="itinerary-control-group">
            <span className="itinerary-control-label">Season</span>
            <div className="itinerary-pills" role="group" aria-label="Travel season">
              {[
                { id: 'springSummer', label: 'May–Aug' },
                { id: 'autumn', label: 'Sep–Oct' },
                { id: 'winter', label: 'Nov–Apr' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`itinerary-pill ${season === s.id ? 'active' : ''}`}
                  onClick={() => setSeason(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="itinerary-control-group">
            <span className="itinerary-control-label">Travel Style</span>
            <div className="itinerary-pills" role="group" aria-label="Travel style">
              {[
                { id: 'balanced', label: 'Balanced' },
                { id: 'trekker', label: 'Trekker' },
                { id: 'culture', label: 'Culture & Slow' },
              ].map((st) => (
                <button
                  key={st.id}
                  type="button"
                  className={`itinerary-pill ${style === st.id ? 'active' : ''}`}
                  onClick={() => setStyle(st.id)}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="itinerary-advisory">
          <strong>{seasonInfo.label}:</strong> {seasonInfo.advisory}
        </div>

        <div className="itinerary-layout">
          <div className="itinerary-days">
            {itinerary.map((dayPlan) => (
              <article key={dayPlan.day} className="itinerary-day-card">
                <div className="itinerary-day-head">
                  <span className="itinerary-day-badge">{dayPlan.day}</span>
                  <h3>{dayPlan.title}</h3>
                </div>
                <ul className="itinerary-slots">
                  {dayPlan.slots.map((slot) => (
                    <li key={slot.time} className="itinerary-slot">
                      <span className="itinerary-slot-time">{slot.time}</span>
                      <div className="itinerary-slot-body">
                        <p>{slot.activity}</p>
                        {slot.link ? (
                          <Link to={slot.link.to} className="itinerary-slot-link">
                            {slot.link.label} &rarr;
                          </Link>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <aside className="itinerary-checklist-card">
            <div className="itinerary-checklist-head">
              <h3>Smart Packing Checklist</h3>
              <span className="itinerary-progress">
                {packedCount}/{seasonInfo.packing.length} packed
              </span>
            </div>
            <p className="itinerary-checklist-sub">Tailored for {seasonInfo.label}</p>
            <ul className="itinerary-checklist">
              {seasonInfo.packing.map((item) => {
                const isChecked = !!checkedItems[`${season}-${item}`];
                return (
                  <li key={item}>
                    <label className={`itinerary-check-label ${isChecked ? 'checked' : ''}`}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleItem(item)}
                      />
                      <span>{item}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
            <Link to="/contact" className="btn-primary btn-full" style={{ textAlign: 'center', display: 'block' }}>
              Ask Travel Desk About This Plan
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
