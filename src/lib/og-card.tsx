export const socialMindImageSize = {
  width: 1200,
  height: 630,
};

type SocialMindCardProps = {
  subtitle: string;
  highlights: [string, string, string];
};

export function SocialMindCard({ subtitle, highlights }: SocialMindCardProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        padding: 42,
        background: 'linear-gradient(135deg, #f5faf8 0%, #dfece7 48%, #f4e6d7 100%)',
        color: '#172128',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          flex: 1,
          borderRadius: 28,
          border: '1px solid rgba(23,33,40,0.12)',
          background: 'rgba(255,255,255,0.88)',
          boxShadow: '0 24px 70px rgba(23,33,40,0.10)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: 760,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '46px 48px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              fontSize: 24,
              fontWeight: 700,
              color: '#0b5d53',
              textTransform: 'uppercase',
              letterSpacing: 1,
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                background: '#0f7668',
              }}
            />
            SocialMind
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.03 }}>
              Le cerveau avant le bras.
            </div>
            <div style={{ fontSize: 30, lineHeight: 1.35, color: '#41525a' }}>{subtitle}</div>
          </div>

          <div style={{ display: 'flex', gap: 14 }}>
            {highlights.map((item) => (
              <div
                key={item}
                style={{
                  display: 'flex',
                  padding: '12px 18px',
                  borderRadius: 999,
                  background: '#e5f4f0',
                  color: '#0b5d53',
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '36px 34px',
            background: 'linear-gradient(160deg, #172128 0%, #22323a 100%)',
            color: '#f7fbf9',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ fontSize: 18, opacity: 0.78, textTransform: 'uppercase', letterSpacing: 1.4 }}>
              Offre Pro
            </div>
            <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1 }}>15 000 F</div>
            <div style={{ fontSize: 22, lineHeight: 1.35, color: '#c6d5cf' }}>
              2 mois offerts au lancement, puis abonnement mensuel pour produire sans plafond.
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              padding: 22,
              borderRadius: 22,
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            <div style={{ fontSize: 20, color: '#8fd4c6', textTransform: 'uppercase', letterSpacing: 1.2 }}>
              Workflow
            </div>
            <div style={{ fontSize: 28, lineHeight: 1.3 }}>
              Brief, production, hooks, hashtags, paywall et export dans une seule interface.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
