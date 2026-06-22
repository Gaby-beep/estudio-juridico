import { studio } from '../data/content'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.inner}>
        <span>
          © {year} {studio.name}
        </span>
        <span>Todos los derechos reservados</span>
      </div>
    </footer>
  )
}

const styles = {
  footer: {
    background: 'var(--color-navy)',
    color: 'var(--color-text-on-navy-muted)',
    padding: '24px 0',
  },
  inner: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '8px',
    fontSize: '13px',
  },
}
