import {Component, StrictMode, type ReactNode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

/** Layar ramah kalau aplikasi gagal dirender — menggantikan layar putih kosong. */
class BatasError extends Component<{children: ReactNode}, {gagal: boolean}> {
  // Proyek ini belum memasang @types/react, jadi tipe props dinyatakan langsung di sini.
  declare props: {children: ReactNode};
  state = {gagal: false};

  static getDerivedStateFromError() {
    return {gagal: true};
  }

  componentDidCatch(error: Error) {
    console.error('Razeo gagal dirender:', error);
  }

  render() {
    if (!this.state.gagal) return this.props.children;
    return (
      <div className="rs-splash" role="alert">
        <div className="rs-splash-logo">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 20h3V10H4v10zm6.5 0h3V4h-3v16zM17 20h3v-7h-3v7z" />
          </svg>
        </div>
        <div className="rs-splash-name">RAZEO</div>
        <p style={{margin: 0, font: '400 .85rem/1.6 ui-sans-serif, system-ui, sans-serif', color: '#6b7280', textAlign: 'center', maxWidth: '20rem'}}>
          Terjadi kesalahan saat menampilkan halaman. Coba muat ulang dulu.
        </p>
        <button
          onClick={() => location.reload()}
          style={{marginTop: '.5rem', padding: '.55rem 1.1rem', border: 0, borderRadius: '.5rem', background: '#059669', color: '#fff', font: '600 .85rem ui-sans-serif, system-ui, sans-serif', cursor: 'pointer'}}
        >
          Muat Ulang
        </button>
      </div>
    );
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BatasError>
      <App />
    </BatasError>
  </StrictMode>,
);
