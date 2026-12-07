import { AUTHORITIES } from '@/data/site';

export function AuthoritiesSection({ alt = false }: { alt?: boolean }) {
  return (
    <section className={`sc reg-section ${alt ? 'alt' : ''}`.trim()}>
      <div className="w">
        <div className="sc-header reg-header">
          <span className="eyebrow">Empanelment &amp; Licenses</span>
          <h2 className="reg-heading">Authorized &amp; Registered Authorities</h2>
          <p className="lead">
            Officially licensed with leading national institutions and municipal bodies across
            Maharashtra.
          </p>
        </div>

        <div className="reg-grid">
          {AUTHORITIES.map((auth) => (
            <div className="reg-card" key={auth.code}>
              <div className="reg-icon">{auth.code}</div>
              <b>{auth.name}</b>
              <span>{auth.role}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
