import { Mahasiswa } from "../data/Mahasiswa";

export default function Dtmhs() {
  return (
    <div style={{
      padding: '2rem',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      backgroundColor: '#f5f7fa',
      minHeight: '100vh'
    }}>
      <h2 style={{
        fontSize: '2rem',
        fontWeight: '700',
        color: '#1a202c',
        marginBottom: '1.5rem',
        borderLeft: '4px solid #3b82f6',
        paddingLeft: '1rem'
      }}>
        Data Mahasiswa
      </h2>

      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05), 0 2px 4px rgba(0, 0, 0, 0.03)',
        overflow: 'hidden'
      }}>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: '0.95rem'
        }}>
          <thead>
            <tr style={{
              backgroundColor: '#3b82f6',
              color: 'white'
            }}>
              <th style={{
                padding: '1rem 1.5rem',
                textAlign: 'left',
                fontWeight: '600',
                textTransform: 'uppercase',
                fontSize: '0.85rem',
                letterSpacing: '0.05em'
              }}>NIM</th>
              <th style={{
                padding: '1rem 1.5rem',
                textAlign: 'left',
                fontWeight: '600',
                textTransform: 'uppercase',
                fontSize: '0.85rem',
                letterSpacing: '0.05em'
              }}>Nama</th>
              <th style={{
                padding: '1rem 1.5rem',
                textAlign: 'left',
                fontWeight: '600',
                textTransform: 'uppercase',
                fontSize: '0.85rem',
                letterSpacing: '0.05em'
              }}>Jurusan</th>
            </tr>
          </thead>
          <tbody>
            {Mahasiswa.map((mhs, index) => (
              <tr
                key={mhs.id}
                style={{
                  backgroundColor: index % 2 === 0 ? '#ffffff' : '#f8fafc',
                  borderBottom: '1px solid #e2e8f0',
                  transition: 'background-color 0.2s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#eff6ff'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? '#ffffff' : '#f8fafc'}
              >
                <td style={{
                  padding: '1rem 1.5rem',
                  color: '#475569',
                  fontWeight: '500'
                }}>{mhs.nim}</td>
                <td style={{
                  padding: '1rem 1.5rem',
                  color: '#1e293b',
                  fontWeight: '600'
                }}>{mhs.nama}</td>
                <td style={{
                  padding: '1rem 1.5rem',
                  color: '#64748b'
                }}>{mhs.jurusan}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}