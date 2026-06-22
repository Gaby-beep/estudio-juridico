export default function ValueDetail() {
  return (
    <>
      <section id="valor-confianza" style={styles.section}>
        <div className="container" style={styles.inner}>
          <i className="ti ti-shield-check" style={styles.icon} aria-hidden="true" />
          <h2 style={styles.heading}>Confianza</h2>
          <p style={styles.text}>
            Sabemos que acudir a un estudio jurídico implica compartir información sensible y
            personal. Por eso, la confidencialidad es un pilar central de nuestro trabajo: cada
            consulta, documento y conversación se maneja bajo estrictas normas de secreto
            profesional.
          </p>
          <p style={styles.text}>
            Cumplimos con la Ley de Protección de Datos Personales y trabajamos con protocolos
            de seguridad de la información para que puedas confiarnos tu caso con total
            tranquilidad.
          </p>
          <a href="#sobre-nosotros" style={styles.btn}>
            Volver
          </a>
        </div>
      </section>

      <section id="valor-compromiso" style={{ ...styles.section, ...styles.sectionAlt }}>
        <div className="container" style={styles.inner}>
          <i className="ti ti-heart-handshake" style={styles.icon} aria-hidden="true" />
          <h2 style={styles.heading}>Compromiso</h2>
          <p style={styles.text}>
            Cada caso recibe atención personalizada: estudiamos a fondo cada situación, te
            mantenemos informado en todo momento y trabajamos con la dedicación que tu caso
            merece, sin importar su complejidad.
          </p>
          <p style={styles.text}>
            Nuestro objetivo no es solo resolver un trámite, sino acompañarte durante todo el
            proceso, defendiendo tus derechos con la misma seriedad con la que defenderíamos
            los nuestros.
          </p>
          <a href="#sobre-nosotros" style={styles.btn}>
            Volver
          </a>
        </div>
      </section>
    </>
  )
}

const styles = {
  section: {
    background: 'rgba(212, 175, 55, 0.04)',
    scrollMarginTop: '80px',
  },
  sectionAlt: {
    background: 'rgba(212, 175, 55, 0.08)',
  },
  inner: {
    maxWidth: '700px',
    textAlign: 'center',
  },
  icon: {
    fontSize: '36px',
    color: 'var(--color-coral)',
    display: 'block',
    marginBottom: '12px',
  },
  heading: {
    fontSize: '22px',
    color: 'var(--color-coral)',
    marginBottom: '20px',
  },
  text: {
    fontSize: '15px',
    color: 'var(--color-text-secondary)',
    lineHeight: 1.8,
    marginBottom: '14px',
  },
  btn: {
    display: 'inline-block',
    background: 'var(--color-coral)',
    color: 'var(--color-navy)',
    padding: '10px 24px',
    borderRadius: 'var(--radius-md)',
    fontSize: '14px',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.03em',
    marginTop: '12px',
  },
}
