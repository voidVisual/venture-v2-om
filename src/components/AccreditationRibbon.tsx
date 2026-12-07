import { ACCREDITATIONS } from '@/data/site';

export function AccreditationRibbon() {
  const items = [...ACCREDITATIONS, ...ACCREDITATIONS];

  return (
    <aside className="ribbon" aria-label="Accreditations">
      <div className="ribbon-track">
        {items.map((item, idx) => (
          <span key={`${item}-${idx}`}>
            <i aria-hidden="true">✓</i> {item}
          </span>
        ))}
      </div>
    </aside>
  );
}
