import { useState } from 'react'
import { contact } from '../data/content'

export default function ScheduleModal({ open, onClose }) {
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(false)

  if (!open) return null

  const today = new Date().toISOString().split('T')[0]

  async function handleSubmit(e) {
    e.preventDefault()
    setSending(true)
    setError(false)

    const formData = new FormData(e.target)
    formData.append('_subject', 'Nuevo turno solicitado - Estudio Jurídico')
    formData.append('_captcha', 'false')
    formData.append('_template', 'table')

    try {
      const response = await fetch(contact.schedulingEndpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })
      if (response.ok) {
        setSent(true)
      } else {
        setError(true)
      }
    } catch {
      setError(true)
    } finally {
      setSending(false)
    }
  }

  function handleClose() {
    setSent(false)
    setError(false)
    onClose()
  }

  return (
    <div style={styles.overlay} onClick={handleClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button style={styles.closeBtn} onClick={handleClose} aria-label="Cerrar">
          ✕
        </button>

        {!sent ? (
          <>
            <i className="ti ti-calendar" style={styles.icon} aria-hidden="true" />
            <h3 style={styles.title}>Reservar turno</h3>
            <p style={styles.subtitle}>
              Elegí el día y horario que te quede mejor. Te confirmaremos por mail o
              WhatsApp a la brevedad.
            </p>

            <form onSubmit={handleSubmit} style={styles.form}>
              {/* Honeypot anti-spam */}
              <input
                type="text"
                name="_honey"
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
              />

              <label style={styles.label}>
                Nombre completo
                <input
                  type="text"
                  name="nombre"
                  required
                  minLength={3}
                  style={styles.input}
                />
              </label>

              <label style={styles.label}>
                Email
                <input type="email" name="email" required style={styles.input} />
              </label>

              <label style={styles.label}>
                Teléfono
                <input type="tel" name="telefono" style={styles.input} />
              </label>

              <div style={styles.row}>
                <label style={{ ...styles.label, flex: 1 }}>
                  Fecha preferida
                  <input
                    type="date"
                    name="fecha"
                    required
                    min={today}
                    style={styles.input}
                  />
                </label>
                <label style={{ ...styles.label, flex: 1 }}>
                  Horario preferido
                  <select name="horario" required style={styles.input}>
                    <option value="">Elegí un horario</option>
                    <option value="09:00 - 11:00">09:00 - 11:00</option>
                    <option value="11:00 - 13:00">11:00 - 13:00</option>
                    <option value="14:00 - 16:00">14:00 - 16:00</option>
                    <option value="16:00 - 18:00">16:00 - 18:00</option>
                  </select>
                </label>
              </div>

              <label style={styles.label}>
                Motivo de la consulta
                <textarea
                  name="motivo"
                  rows={3}
                  style={styles.textarea}
                  placeholder="Contanos brevemente tu situación legal"
                />
              </label>

              {error && (
                <p style={styles.errorText}>
                  Hubo un problema al enviar. Probá de nuevo o escribinos por WhatsApp.
                </p>
              )}

              <button type="submit" disabled={sending} style={styles.submitBtn}>
                {sending ? 'Enviando...' : 'Solicitar turno'}
              </button>
            </form>
          </>
        ) : (
          <div style={styles.successBox}>
            <i className="ti ti-circle-check" style={styles.successIcon} aria-hidden="true" />
            <h3 style={styles.title}>¡Turno solicitado!</h3>
            <p style={styles.subtitle}>
              Recibimos tu solicitud. Te vamos a confirmar el día y horario por mail o
              WhatsApp a la brevedad.
            </p>
            <button onClick={handleClose} style={styles.submitBtn}>
              Cerrar
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
    padding: '20px',
  },
  modal: {
    background: 'var(--color-navy-light)',
    border: '1px solid rgba(212, 175, 55, 0.25)',
    borderRadius: 'var(--radius-lg)',
    padding: '32px',
    maxWidth: '480px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    position: 'relative',
    textAlign: 'center',
  },
  closeBtn: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    background: 'transparent',
    border: 'none',
    color: 'var(--color-text-secondary)',
    fontSize: '18px',
  },
  icon: {
    fontSize: '32px',
    color: 'var(--color-coral)',
    marginBottom: '8px',
    display: 'block',
  },
  title: {
    fontSize: '20px',
    color: 'var(--color-coral)',
    marginBottom: '8px',
  },
  subtitle: {
    fontSize: '14px',
    color: 'var(--color-text-secondary)',
    marginBottom: '20px',
    lineHeight: 1.6,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    textAlign: 'left',
  },
  row: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
  },
  label: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    fontSize: '13px',
    color: 'var(--color-text-secondary)',
  },
  input: {
    background: 'var(--color-navy)',
    color: 'var(--color-text-primary)',
    border: '1px solid rgba(212, 175, 55, 0.25)',
    borderRadius: 'var(--radius-md)',
    padding: '10px 12px',
    fontSize: '14px',
    fontFamily: 'var(--font-sans)',
  },
  textarea: {
    background: 'var(--color-navy)',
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
    marginTop: '4px',
  },
  errorText: {
    fontSize: '13px',
    color: '#e74c3c',
  },
  successBox: {
    padding: '12px 0',
  },
  successIcon: {
    fontSize: '40px',
    color: 'var(--color-coral)',
    marginBottom: '12px',
    display: 'block',
  },
}
