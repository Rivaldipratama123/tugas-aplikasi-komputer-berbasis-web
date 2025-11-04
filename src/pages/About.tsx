export default function About() {
  return (
    <div style={{
      minHeight: 'calc(100vh - 80px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        maxWidth: '800px',
        width: '100%'
      }}>
        <div style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          padding: '3rem',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08), 0 4px 12px rgba(0, 0, 0, 0.05)',
          border: '1px solid rgba(59, 130, 246, 0.1)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '2rem'
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem'
            }}>
              ℹ️
            </div>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              color: '#1e293b',
              margin: '0',
              background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Halaman About
            </h2>
          </div>

          <div style={{
            borderLeft: '4px solid #3b82f6',
            paddingLeft: '1.5rem',
            marginBottom: '2rem'
          }}>
            <p style={{
              fontSize: '1.15rem',
              lineHeight: '1.8',
              color: '#475569',
              margin: '0'
            }}>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vero velit dolor nesciunt odio omnis! Excepturi quisquam, mollitia adipisci tempore voluptatum necessitatibus corporis.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem',
            marginTop: '2.5rem'
          }}>
            <div style={{
              padding: '1.5rem',
              backgroundColor: '#f0f9ff',
              borderRadius: '12px',
              border: '1px solid #bfdbfe',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(59, 130, 246, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}>
              <div style={{
                fontSize: '2rem',
                marginBottom: '0.5rem'
              }}>🎯</div>
              <h3 style={{
                fontSize: '1.1rem',
                fontWeight: '700',
                color: '#1e293b',
                marginBottom: '0.5rem'
              }}>Visi</h3>
              <p style={{
                fontSize: '0.9rem',
                color: '#64748b',
                lineHeight: '1.6',
                margin: '0'
              }}>Menjadi platform terdepan dalam pengelolaan data</p>
            </div>

            <div style={{
              padding: '1.5rem',
              backgroundColor: '#faf5ff',
              borderRadius: '12px',
              border: '1px solid #e9d5ff',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(139, 92, 246, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}>
              <div style={{
                fontSize: '2rem',
                marginBottom: '0.5rem'
              }}>🚀</div>
              <h3 style={{
                fontSize: '1.1rem',
                fontWeight: '700',
                color: '#1e293b',
                marginBottom: '0.5rem'
              }}>Misi</h3>
              <p style={{
                fontSize: '0.9rem',
                color: '#64748b',
                lineHeight: '1.6',
                margin: '0'
              }}>Memberikan solusi inovatif dan efisien</p>
            </div>

            <div style={{
              padding: '1.5rem',
              backgroundColor: '#f0fdf4',
              borderRadius: '12px',
              border: '1px solid #bbf7d0',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(34, 197, 94, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}>
              <div style={{
                fontSize: '2rem',
                marginBottom: '0.5rem'
              }}>💡</div>
              <h3 style={{
                fontSize: '1.1rem',
                fontWeight: '700',
                color: '#1e293b',
                marginBottom: '0.5rem'
              }}>Nilai</h3>
              <p style={{
                fontSize: '0.9rem',
                color: '#64748b',
                lineHeight: '1.6',
                margin: '0'
              }}>Integritas, kualitas, dan kepercayaan</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}