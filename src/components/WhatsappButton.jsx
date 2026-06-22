import { contact } from '../data/content'

export default function WhatsappButton() {
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappMessage,
  )}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      style={styles.button}
      aria-label="Escribinos por WhatsApp"
    >
      <i className="ti ti-brand-whatsapp" style={styles.icon} aria-hidden="true" />
    </a>
  )
}

const styles = {
  button: {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    background: '#25d366',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
    zIndex: 50,
  },
  icon: {
    fontSize: '28px',
    color: '#ffffff',
  },
}
