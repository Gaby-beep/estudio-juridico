import { lawyers } from '../data/content'

export default function Team() {
  return (
    <section id="equipo" style={{ background: 'var(--color-cream)' }}>
      <div className="container">
        <h2 style={styles.heading}>Quiénes somos</h2>
        <div style={styles.grid}>
          {lawyers.map((lawyer) => (
            <div key={lawyer.id} style={styles.card}>
              <div style={styles.avatar}>
                {lawyer.photo ? (
                  <img src={lawyer.photo} alt={lawyer.name} style={styles.avatarImg} />
                ) : (
                  <span style={styles.initials}>
                    {lawyer.name
                      .split(' ')
                      .map((w) => w[0])
                      .join('')}
                  </span>
                )}
              </div>
              <h3 style={styles.name}>{lawyer.name}</h3>
              <p style={styles.title}>{lawyer.title}</p>
              <p style={styles.bio}>{lawyer.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const styles = {
  heading: {
    fontSize: '24px',
    color: 'var(--color-coral)',
    textAlign: 'center',
    marginBottom: '28px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '24px',
  },
  card: {
    background: 'var(--color-navy-light)',
    border: 'var(--border-subtle)',
    borderRadius: 'var(--radius-lg)',
    padding: '28px',
  },
  avatar: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    background: 'var(--color-coral)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '16px',
    overflow: 'hidden',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  initials: {
    color: 'var(--color-navy)',
    fontFamily: 'var(--font-serif)',
    fontSize: '20px',
  },
  name: {
    fontSize: '17px',
    color: 'var(--color-text-on-navy)',
    marginBottom: '4px',
  },
  title: {
    fontSize: '13px',
    color: 'var(--color-coral)',
    marginBottom: '12px',
  },
  bio: {
    fontSize: '14px',
    color: 'var(--color-text-secondary)',
    lineHeight: 1.6,
  },
}
