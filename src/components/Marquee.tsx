const ITEMS = [
  'Z1XTX',
  'TATTOO ALMATY',
  'MEME FLASH',
  'KAZAKH ORNAMENTS',
  'SNOW LEOPARD CORE',
  'BLACK INK',
];

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i} className="marquee-item">
            {item}
            <span className="marquee-star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
