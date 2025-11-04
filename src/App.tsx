import About from './pages/About'
import Contact from './pages/Contact'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import DataMhs from './pages/Dtmhs';

function App() {
  return (
    <>
      <Router>
        <nav style={{
          backgroundColor: '#1e293b',
          padding: '1rem 0',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          marginBottom: '0',
          position: 'sticky',
          top: '0',
          zIndex: '1000',
          width: '100%'
        }}>
          <div style={{
            display: 'flex',
            gap: '2rem',
            alignItems: 'center',
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 2rem'
          }}>
            <Link
              to="/"
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                fontSize: '1.1rem',
                fontWeight: '600',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                transition: 'all 0.3s ease',
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#3b82f6';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Home
            </Link>
            <Link
              to="/about"
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                fontSize: '1.1rem',
                fontWeight: '600',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#3b82f6';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              About
            </Link>
            <Link
              to="/contact"
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                fontSize: '1.1rem',
                fontWeight: '600',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#3b82f6';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Contact
            </Link>
            <Link
              to="/data-mhs"
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                fontSize: '1.1rem',
                fontWeight: '600',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#3b82f6';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Data Mahasiswa
            </Link>
          </div>
        </nav>

        <main style={{
          minHeight: 'calc(100vh - 80px)',
          backgroundColor: '#f5f7fa',
          width: '100%'
        }}>
          <Routes>
            <Route path="/" element={
              <div style={{
                padding: '3rem 2rem',
                textAlign: 'center',
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
              }}>
                <h1 style={{
                  fontSize: '3rem',
                  fontWeight: '800',
                  color: '#3b82f6',
                  marginBottom: '1rem'
                }}>
                  Welcome Home
                </h1>
                <p style={{
                  fontSize: '1.25rem',
                  color: '#64748b',
                  maxWidth: '600px',
                  margin: '0 auto'
                }}>
                  Selamat datang di aplikasi data mahasiswa
                </p>
              </div>
            } />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/data-mhs" element={<DataMhs />} />
          </Routes>
        </main>
      </Router>
    </>
  );
}

export default App;