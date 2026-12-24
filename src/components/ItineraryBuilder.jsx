import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { readShortlist } from '../utils/shortlist';
import useContentData from '../hooks/useContentData';
import { trackEvent } from '../utils/analytics';

const SEASON_META = {
  springSummer: {
    label: 'Summer (May–Aug)',
    advisory: 'Expect strong sun. Check for monsoon disruptions on the approach roads.',
    packing: [
      'Broken-in hiking shoes for scree',
      'Fleece + windproof shell jacket',
      'SPF 50 sunscreen & UV sunglasses',
      'Reusable 2L water bottle (high altitude)',
      'Cash from Reckong Peo / Pooh ATM',
    ],
  },
  autumn: {
    label: 'Autumn (Sep–Oct)',
    advisory: 'Look for the changing poplars. Pack warm layers for crisp mornings.',
    packing: [
      'Packable down jacket',
      'Sturdy trail / walking shoes',
      'Thermal base layers for night',
      'Camera + extra battery (cold drains cells)',
      'Cash, ID and any required permits',
    ],
  },
  winter: {
    label: 'Winter (Nov–Apr)',
    advisory:
      'Check road conditions and accommodation before departure. Expect freezing nights and possible closures.',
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
  const walk = isWinter
    ? 'Ask your host which paths are open. Stay off lake ice and skip the ridge in winter.'
    : 'If fully acclimatised and conditions allow, join a local guide for the walk towards Tashigang.';

  const day1 = {
    day: 'Day 1',
    title: 'Settle into the village',
    slots: [
      {
        time: 'Afternoon',
        activity: 'After a gradual ascent, check in with your host and rest.',
        link: { to: '/stays', label: 'Browse Stays' },
      },
      {
        time: 'Late Afternoon',
        activity: 'If you feel well, take a short, gentle walk to the lakeshore.',
        link: { to: '/experiences/nako-lake', label: 'Nako Lake Guide' },
      },
      {
        time: 'Sunset',
        activity: 'Watch the light move across the ridges from the village.',
      },
    ],
  };

  const day2 =
    style !== 'trekker'
      ? {
          day: 'Day 2',
          title: 'The temple courtyard',
          slots: [
            {
              time: 'Morning',
              activity:
                'Ask the caretaker which temples are open. In the main temple, look for a painted mandala on each side wall.',
              link: { to: '/experiences/nako-monastery', label: 'Monastery Guide' },
            },
            {
              time: 'Afternoon',
              activity:
                style === 'culture'
                  ? 'Look for carved timber doorways and painted walls in the village lanes.'
                  : 'Follow the shore for views across Nako Lake.',
              link: { to: '/events', label: 'Cultural Calendar' },
            },
            {
              time: 'Evening',
              activity:
                'Arrange dinner with your host in advance. Ask whether they make thukpa or buckwheat rotis.',
            },
          ],
        }
      : {
          day: 'Day 2',
          title: 'Scout the walking routes',
          slots: [
            {
              time: 'Morning',
              activity:
                'Ask a guide about trails for later in your stay. Keep today gentle and explore the village lanes.',
              link: { to: '/experiences/tashigang-gompa', label: 'Tashigang Guide' },
            },
            {
              time: 'Afternoon',
              activity:
                'Visit the courtyard at Nako Monastery and ask about the paintings in the main temple.',
              link: { to: '/experiences/nako-monastery', label: 'Monastery Guide' },
            },
            {
              time: 'Evening',
              activity: 'If the sky is clear, look for stars from the village.',
            },
          ],
        };

  const day3 = {
    day: 'Day 3',
    title: days === 5 ? 'A morning by the water' : 'A last look at the lake',
    slots: [
      {
        time: 'Sunrise',
        activity:
          'Return to the lake before the breeze picks up. Look for the first light on the water.',
      },
      {
        time: 'Morning',
        activity:
          style === 'culture'
            ? 'Walk the old lanes and look for the carved windows over the doorways.'
            : style === 'trekker'
              ? walk
              : 'Walk the upper village lanes for a final view of the valley.',
      },
      {
        time: 'Afternoon',
        activity:
          days === 5
            ? 'Take a break at your stay and confirm the route for tomorrow.'
            : 'Continue north via Sumdo toward Spiti Valley (Tabo & Kaza) or descend via Khab Sangam toward Kalpa.',
        link: { to: '/planning', label: 'Route Details' },
      },
    ],
  };

  const day4 = {
    day: 'Day 4',
    title: 'A day in Spiti',
    slots: [
      {
        time: 'Morning',
        activity:
          'Confirm permits, road conditions and return transport before setting out for Tabo via Sumdo.',
      },
      {
        time: 'Afternoon',
        activity:
          'Walk through the old compound at Tabo Monastery. Check with the caretaker before entering a temple.',
      },
      {
        time: 'Evening',
        activity: 'Allow enough time to return to Nako before dusk.',
      },
    ],
  };

  const day5 = {
    day: 'Day 5',
    title: 'Back through Khab',
    slots: [
      {
        time: 'Morning',
        activity:
          'Descend the switchbacks and pause at Khab Sangam where the Spiti and Sutlej rivers meet.',
        link: { to: '/experiences/khab-hangrang', label: 'Khab Sangam Guide' },
      },
      {
        time: 'Midday',
        activity: 'Allow time for lunch in Pooh or Reckong Peo.',
      },
      {
        time: 'Afternoon',
        activity: 'Continue along NH5 toward Kalpa, Rampur, or Shimla.',
      },
    ],
  };

  if (days === 2) return [day1, day2];
  if (days === 5) {
    const localDay = {
      day: 'Day 4',
      title: 'A day close to home',
      slots: [
        { time: 'Morning', activity: 'Look for the soft light on the rooftops from a sheltered spot.' },
        { time: 'Afternoon', activity: 'Ask your host about local recipes and share a hot meal.' },
      ],
    };
    return [day1, day2, day3, isWinter ? localDay : day4, day5];
  }
  return [day1, day2, day3];
}

function readPlan() {
  try {
    const saved = JSON.parse(localStorage.getItem('nako-plan-v1'));
    if (
      [2, 3, 5].includes(saved?.days) &&
      Object.hasOwn(SEASON_META, saved.season) &&
      ['balanced', 'culture', 'trekker'].includes(saved.style) &&
      saved.checkedItems &&
      typeof saved.checkedItems === 'object'
    )
      return saved;
  } catch {
    // Private browsing may restrict access to local storage.
  }
  return { days: 3, season: 'autumn', style: 'balanced', checkedItems: {} };
}

export default function ItineraryBuilder() {
  const [initial] = useState(readPlan);
  const [saved] = useState(readShortlist);
  const { data: directory } = useContentData('/data/stays.json');
  const stays = directory.filter((stay) => saved.includes(stay.title));
  const [days, setDays] = useState(initial.days);
  const [season, setSeason] = useState(initial.season);
  const [style, setStyle] = useState(initial.style);
  const [checkedItems, setCheckedItems] = useState(initial.checkedItems);
  const [copied, setCopied] = useState(false);
  const [copyText, setCopyText] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('nako-plan-v1', JSON.stringify({ days, season, style, checkedItems }));
    } catch {
      // The on-page checklist and export still work without storage.
    }
  }, [days, season, style, checkedItems]);

  const seasonInfo = SEASON_META[season];
  const itinerary = useMemo(() => buildItinerary(days, season, style), [days, season, style]);

  const packedCount = seasonInfo.packing.filter((item) => checkedItems[`${season}-${item}`]).length;

  function choose(setter, value) {
    setter(value);
    setCopied(false);
    setCopyText('');
  }

  const toggleItem = (item) => {
    setCopied(false);
    setCopyText('');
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
      ...(stays.length
        ? ['Saved stays', ...stays.map(({ title, bookingUrl }) => title + ' — ' + bookingUrl), '']
        : []),
      'Packing checklist',
      ...seasonInfo.packing.map(
        (item) => `  [${checkedItems[season + '-' + item] ? 'x' : ' '}] ${item}`,
      ),
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      trackEvent('itinerary_copied', { days, season, style });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyText(lines.join('\n'));
    }
  };

  return (
    <section id="itinerary-builder" className="section tinted">
      <div className="container">
        <div className="itinerary-header">
          <div>
            <h2>Your itinerary</h2>
            <p className="subtitle">
              Choose your days in Nako after allowing time for a gradual ascent.
            </p>
          </div>
          <button type="button" className="btn-outline" onClick={handleCopy}>
            {copied ? '✓ Itinerary Copied' : 'Copy Plan'}
          </button>
        </div>

        {copyText && (
          <textarea
            readOnly
            aria-label="Select and copy your plan"
            onFocus={(e) => e.target.select()}
            value={copyText}
          />
        )}
        <div className="itinerary-controls">
          <div className="itinerary-control-group">
            <span className="itinerary-control-label">Duration</span>
            <div className="itinerary-pills" role="group" aria-label="Trip duration">
              {[2, 3, 5].map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`itinerary-pill ${days === d ? 'active' : ''}`}
                  aria-pressed={days === d}
                  onClick={() => choose(setDays, d)}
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
                  aria-pressed={season === s.id}
                  onClick={() => choose(setSeason, s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="itinerary-control-group">
            <span className="itinerary-control-label">Travel style</span>
            <div className="itinerary-pills" role="group" aria-label="Travel style">
              {[
                { id: 'balanced', label: 'Balanced' },
                { id: 'trekker', label: 'Trekker' },
                { id: 'culture', label: 'Culture' },
              ].map((st) => (
                <button
                  key={st.id}
                  type="button"
                  className={`itinerary-pill ${style === st.id ? 'active' : ''}`}
                  aria-pressed={style === st.id}
                  onClick={() => choose(setStyle, st.id)}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="itinerary-advisory">
          <strong>{seasonInfo.label}</strong> · {seasonInfo.advisory}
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
              <h3>Packing list</h3>
              <span className="itinerary-progress">
                {packedCount}/{seasonInfo.packing.length} packed
              </span>
            </div>
            <p className="itinerary-checklist-sub">{seasonInfo.label}</p>
            <ul className="itinerary-checklist">
              {seasonInfo.packing.map((item) => {
                const isChecked = !!checkedItems[`${season}-${item}`];
                return (
                  <li key={item}>
                    <label className={`itinerary-check-label ${isChecked ? 'checked' : ''}`}>
                      <input type="checkbox" checked={isChecked} onChange={() => toggleItem(item)} />
                      <span>{item}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
            {stays.length > 0 && (
              <div className="plan-stays">
                <h3>Saved stays</h3>
                {stays.map((stay) => (
                  <a key={stay.title} href={stay.bookingUrl} target="_blank" rel="noreferrer">
                    {stay.title} ↗
                  </a>
                ))}
              </div>
            )}
            <Link
              to="/stays"
              className="btn-primary btn-full"
              style={{ textAlign: 'center', display: 'block' }}
            >
              {stays.length ? 'See all stays' : 'Find a stay'}
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
