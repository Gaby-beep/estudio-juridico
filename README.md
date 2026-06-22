# Sitio web — Estudio Jurídico

Sitio institucional construido con React + Vite. Sin backend propio: el
formulario de contacto, los turnos y WhatsApp se resuelven con servicios
externos gratuitos.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre en `http://localhost:5173`.

## Estructura

```
src/
  data/content.js       ← TODOS los textos, datos de contacto y áreas de
                           práctica. Editar acá, no en los componentes.
  components/
    Header.jsx
    Hero.jsx
    PracticeAreas.jsx
    Team.jsx
    Contact.jsx          ← formulario + turnos + whatsapp
    Footer.jsx
    WhatsappButton.jsx    ← botón flotante
  styles/global.css      ← paleta de colores y tipografía (variables CSS)
  App.jsx                ← arma la página juntando los componentes
```

## Pendientes antes de publicar

Estos son placeholders en `src/data/content.js` que hay que reemplazar
con datos reales:

- [ ] `studio.name` — nombre real del estudio
- [ ] `lawyers` — nombres, matrícula, bio y fotos de las dos abogadas
- [ ] `contact.email`, `contact.phone`, `contact.address`
- [ ] `contact.whatsappNumber` — número con código de país, sin espacios
      (ej: `5491122334455`)
- [ ] `contact.schedulingUrl` — link de Calendly o Cal.com una vez creado
- [ ] `contact.formEndpoint` — endpoint de Formspree una vez creado

## Cómo configurar el formulario (Formspree)

1. Crear cuenta gratis en https://formspree.io
2. Crear un formulario nuevo, copiar el endpoint (algo como
   `https://formspree.io/f/abcd1234`)
3. Pegarlo en `contact.formEndpoint`

## Cómo configurar los turnos (Calendly)

1. Crear cuenta gratis en https://calendly.com
2. Configurar disponibilidad horaria
3. Copiar el link público y pegarlo en `contact.schedulingUrl`

## Deploy

Recomendado: [Vercel](https://vercel.com) o [Netlify](https://netlify.com).
Ambos tienen plan gratuito, deploy automático conectando el repositorio
de GitHub, y soporte para dominio propio.

```bash
npm run build
```

Esto genera la carpeta `dist/` lista para subir.
