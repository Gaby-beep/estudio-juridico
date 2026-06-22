import { studio } from '../data/content'

export default function Header() {
  return (
    <header style={styles.header}>
      <div className="container" style={styles.inner}>
        <span style={styles.logo}>{studio.name}</span>
        <nav style={styles.nav}>
          <a href="#areas">Áreas</a>
          <a href="#sobre-nosotros">Sobre nosotros</a>
          <a href="#equipo">Equipo</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <a href="#contacto" style={styles.cta}>
          Reservar consulta
        </a>
      </div>
    </header>
  )
}

const styles = {
  header: {
    borderBottom: 'var(--border-subtle)',
    position: 'sticky',
    top: 0,
    background: 'var(--color-navy)',
    zIndex: 10,
  },
  inner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '18px 24px',
  },
  logo: {
    fontFamily: 'var(--font-serif)',
    fontSize: '18px',
    fontWeight: 500,
    color: 'var(--color-coral)',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '28px',
    fontSize: '14px',
    color: 'var(--color-text-on-navy-muted)',
  },
  cta: {
    background: 'var(--color-coral)',
    color: 'var(--color-navy)',
    padding: '9px 18px',
    borderRadius: 'var(--radius-md)',
    fontSize: '14px',
    fontWeight: 500,
  },
}
