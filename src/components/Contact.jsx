import { useState, useRef } from 'react'
import { contact } from '../data/content'
import ScheduleModal from './ScheduleModal'

// Rate limiting simple en memoria del componente
let lastSubmit = 0
let attempts = 0
let blockUntil = 0

function canSubmit() {
  const now = Date.now()
  if (now < blockUntil) return { ok: false, reason: 'blocked' }
  if (now - lastSubmit < 5000) return { ok: false, reason: 'tooSoon' }
  attempts++
  if (attempts >= 3) {
    blockUntil = now + 60000
    attempts = 0
    return { ok: false, reason: 'blocked' }
  }
  lastSubmit = now
  return { ok: true }
}

function containsSuspiciousContent(value) {
  const patterns = [
    /<script[\s\S]*?>/i,
    /javascript:/i,
    /on\w+\s*=/i,
    /SELECT\s+.*FROM/i,
    /DROP\s+TABLE/i,
    /UNION\s+SELECT/i,
  ]
  return patterns.some((p) => p.test(value))
}

export default function Contact() {
  const [scheduleOpen, setScheduleOpen] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState('')
  const formRef = useRef(null)

  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappMessage,
  )}`

  async function handleSubmit(e) {
    e.preventDefault()
    setErrorMsg('')

    const rl = canSubmit()
    if (!rl.ok) {
      setErrorMsg(
        rl.reason === 'blocked'
          ? 'Demasiados intentos. Esperá un minuto antes de volver a intentar.'
          : 'Por favor esperá unos segundos antes de enviar otro mensaje.',
      )
      return
    }

    const form = e.target
    const formData = new FormData(form)

    for (const [key, value] of formData.entries()) {
      if (typeof value === 'string' && containsSuspiciousContent(value)) {
        setErrorMsg('Contenido no permitido detectado.')
        return
      }
    }

    if (formData.get('nombre').trim().length < 3) {
      setErrorMsg('El nombre debe tener al menos 3 caracteres.')
      return
    }
    if (formData.get('mensaje').trim().length < 10) {
      setErrorMsg('El mensaje debe tener al menos 10 caracteres.')
      return
    }

    formData.append('_captcha', 'false')
    formData.append('_subject', 'Nueva consulta - Estudio Jurídico')
    formData.append('_template', 'table')

    setStatus('sending')
    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })
      if (response.ok) {
        setStatus('sent')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  function resetForm() {
    setStatus('idle')
    setErrorMsg('')
  }

  return (
    <section id="contacto">
      <div className="container">
        <h2 style={styles.heading}>Contacto</h2>
        <p style={styles.intro}>Completá el formulario y nos comunicaremos contigo a la brevedad</p>

        <div style={styles.grid}>
          {status !== 'sent' ? (
            <form ref={formRef} onSubmit={handleSubmit} style={styles.form} noValidate>
              {/* Honeypot anti-spam */}
              <input
                type="text"
                name="_honey"
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <label style={styles.label}>
                Nombre completo *
                <input type="text" name="nombre" required minLength={3} style={styles.input} />
              </label>
              <label style={styles.label}>
                Email *
                <input type="email" name="email" required style={styles.input} />
              </label>
              <label style={styles.label}>
                Teléfono (opcional)
                <input type="tel" name="telefono" style={styles.input} />
              </label>
              <label style={styles.label}>
                Mensaje *
                <textarea
                  name="mensaje"
                  required
                  minLength={10}
                  rows={4}
                  style={styles.textarea}
                />
              </label>

              {errorMsg && <p style={styles.errorText}>{errorMsg}</p>}

              <button type="submit" disabled={status === 'sending'} style={styles.submitBtn}>
                {status === 'sending' ? 'Enviando...' : 'Enviar consulta'}
              </button>

              {status === 'error' && (
                <p style={styles.errorText}>
                  Hubo un problema al enviar. Probá de nuevo o escribinos por WhatsApp.
                </p>
              )}

              <small style={styles.privacyNote}>
                🔒 Tus datos serán procesados de forma segura y confidencial conforme a la
                LPDP (Ley de Protección de Datos Personales).
              </small>
            </form>
          ) : (
            <div style={styles.successCard}>
              <i className="ti ti-circle-check" style={styles.successIcon} aria-hidden="true" />
              <h3 style={styles.successTitle}>¡Mensaje enviado!</h3>
              <p style={styles.successText}>
                Tu consulta fue recibida correctamente. Nos comunicaremos con vos a la
                brevedad.
              </p>
              <button onClick={resetForm} style={styles.submitBtn}>
                Enviar otro mensaje
              </button>
            </div>
          )}

          {/* Opciones rápidas: turnos y WhatsApp */}
          <div style={styles.quickOptions}>
            <button
              type="button"
              onClick={() => setScheduleOpen(true)}
              style={{ ...styles.optionCard, ...styles.optionCardButton }}
            >
              <i className="ti ti-calendar" style={styles.optionIcon} aria-hidden="true" />
              <div>
                <p style={styles.optionTitle}>Reservar turno</p>
                <p style={styles.optionText}>Elegí día y horario para tu consulta</p>
              </div>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...styles.optionCard, ...styles.whatsappCard }}
            >
              <i className="ti ti-brand-whatsapp" style={styles.optionIcon} aria-hidden="true" />
              <div>
                <p style={styles.optionTitle}>Escribinos por WhatsApp</p>
                <p style={styles.optionText}>Respuesta rápida en horario de oficina</p>
              </div>
            </a>

            <div style={styles.infoBlock}>
              <p style={styles.infoLine}>
                <i className="ti ti-mail" aria-hidden="true" /> {contact.email}
              </p>
              <p style={styles.infoLine}>
                <i className="ti ti-phone" aria-hidden="true" /> {contact.phone}
              </p>
              <p style={styles.infoLine}>
                <i className="ti ti-map-pin" aria-hidden="true" /> {contact.address}
              </p>
            </div>
          </div>
        </div>
      </div>

      <ScheduleModal open={scheduleOpen} onClose={() => setScheduleOpen(false)} />
    </section>
  )
}

const styles = {
  heading: {
    fontSize: '24px',
    color: 'var(--color-coral)',
    textAlign: 'center',
    marginBottom: '8px',
  },
  intro: {
    fontSize: '14px',
    color: 'var(--color-text-secondary)',
    textAlign: 'center',
    marginBottom: '28px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr',
    gap: '32px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  label: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    fontSize: '13px',
    color: 'var(--color-text-secondary)',
  },
  input: {
    background: 'var(--color-navy-light)',
    color: 'var(--color-text-primary)',
    border: '1px solid rgba(212, 175, 55, 0.25)',
    borderRadius: 'var(--radius-md)',
    padding: '10px 12px',
    fontSize: '14px',
    fontFamily: 'var(--font-sans)',
  },
  textarea: {
    background: 'var(--color-navy-light)',
    color: 'var(--color-text-primary)',
    border: '1px solid rgba(212, 175, 55, 0.25)',
    borderRadius: 'var(--radius-md)',
    padding: '10px 12px',
    fontSize: '14px',
    fontFamily: 'var(--font-sans)',
    resize: 'vertical',
  },
  submitBtn: {
    background: 'var(--color-coral)',
    color: 'var(--color-navy)',
    border: 'none',
    borderRadius: 'var(--radius-md)',
    padding: '12px 20px',
    fontSize: '14px',
    fontWeight: 600,
    alignSelf: 'flex-start',
  },
  errorText: {
    fontSize: '13px',
    color: '#e74c3c',
  },
  privacyNote: {
    fontSize: '12px',
    color: 'var(--color-text-secondary)',
    lineHeight: 1.5,
  },
  successCard: {
    background: 'rgba(212, 175, 55, 0.06)',
    border: '1px solid rgba(212, 175, 55, 0.25)',
    borderRadius: 'var(--radius-lg)',
    padding: '32px 24px',
    textAlign: 'center',
  },
  successIcon: {
    fontSize: '40px',
    color: 'var(--color-coral)',
    marginBottom: '12px',
    display: 'block',
  },
  successTitle: {
    fontSize: '18px',
    color: 'var(--color-coral)',
    marginBottom: '8px',
  },
  successText: {
    fontSize: '14px',
    color: 'var(--color-text-secondary)',
    marginBottom: '20px',
    lineHeight: 1.6,
  },
  quickOptions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  optionCard: {
    display: 'flex',
    gap: '14px',
    alignItems: 'flex-start',
    border: 'var(--border-subtle)',
    borderRadius: 'var(--radius-lg)',
    padding: '16px',
  },
  optionCardButton: {
    background: 'transparent',
    width: '100%',
    textAlign: 'left',
    fontFamily: 'var(--font-sans)',
    color: 'inherit',
  },
  whatsappCard: {
    background: 'rgba(212, 175, 55, 0.08)',
  },
  optionIcon: {
    fontSize: '22px',
    color: 'var(--color-coral)',
    marginTop: '2px',
  },
  optionTitle: {
    fontSize: '14px',
    color: 'var(--color-text-on-navy)',
    fontWeight: 500,
    marginBottom: '4px',
  },
  optionText: {
    fontSize: '13px',
    color: 'var(--color-text-secondary)',
  },
  infoBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginTop: '8px',
    fontSize: '13px',
    color: 'var(--color-text-secondary)',
  },
  infoLine: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
}
