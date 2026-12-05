import React from 'react';

const Planovac = () => {
  return (
    <div style={{ padding: '0 15px' }}>
      <div className="card symmetric-card" style={{ width: '100%', maxWidth: 'none', margin: '0 auto' }}>
        <div className="card-main-layout">
          <div className="card-left-info">
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span className="tag">SYSTÉM</span>
              <h2 className="card-title" style={{ margin: 0, fontSize: '1.4em' }}>PLÁNOVAČ</h2>
            </div>
            <p className="card-loc" style={{ marginTop: '8px', marginBottom: 0 }}>📍 Pracovný priestor a organizácia úloh</p>
          </div>
        </div>
        
        <div className="card-description-block" style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <p className="card-desc" style={{ margin: 0, color: '#8c8c82' }}>
            Plánovač bude tvojím centrálnym riadiacim uzlom pre správu úloh, termínov, zákaziek a prepojenie s tvojím pracovným ekosystémom.
          </p>
          <p className="card-desc" style={{ margin: 0, color: '#8c8c82' }}>
            Plný prístup a používanie tohto modulu budú dostupné po prihlásení cez <strong>Google účet (G prihlásenie)</strong>, ktoré sa odomkne aktiváciou <strong>FULL verzie</strong> služby (predbežne plánovanej na jednorazový poplatok okolo <strong>20 EUR lifetime</strong>).
          </p>
        </div>
      </div>
    </div>
  );
};

export default Planovac;