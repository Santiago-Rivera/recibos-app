# 🧾 Generador de Recibos sencillo

Aplicación web para generar comprobantes de pago de forma rápida, sin papel, sin Excel y sin complicaciones.

---

## El problema que resuelve

Las empresas y organizaciones que cobran en cuotas (libros, cursos, planes de pago) suelen generar sus recibos a mano, en hojas impresas o en archivos de Excel que se editan cada vez. Eso lleva a errores, pérdida de tiempo y recibos con formatos inconsistentes.

Este proyecto nació para resolver exactamente eso: un formulario simple que genera un recibo profesional en segundos, con número de serie automático, y que se puede imprimir o compartir por WhatsApp directamente desde el navegador.

---

## ¿Para qué sirve?

- Generar comprobantes de pago con numeración automática (`REC-0001`, `REC-0002`, etc.)
- Registrar datos clave del cobro: cliente, abono, saldo anterior, saldo actual, próximo cobro y número de cuotas
- Mostrar la información del banco donde se realizó el depósito con logos incluidos
- Incluir un aviso de recargo y firma del cobrador
- Compartir el recibo como imagen directamente por WhatsApp o descargarlo
- Imprimirlo con un diseño limpio y listo para entregar

---

## ¿A quién va dirigido?

Principalmente a **cobradores y vendedores** de empresas que operan con planes de pago en cuotas, como distribuidoras de libros, cursos, material religioso u otro tipo de productos con financiamiento propio.

También es útil para cualquier **pequeña empresa o emprendimiento** que necesite emitir comprobantes de cobro sin depender de software contable complejo ni conexión a internet.

---

## Stack técnico

- **React 18** — interfaz de usuario
- **Vite** — bundler y entorno de desarrollo
- **html2canvas** — exportación del recibo como imagen
- **Web Share API** — compartir directamente desde el navegador (móvil/escritorio)
- **Vercel Analytics** — seguimiento de uso en producción

---

## Cómo correrlo localmente

```bash
# Instalar dependencias
npm install

# Iniciar en modo desarrollo
npm run dev

# Construir para producción
npm run build
```

---

## Estructura del proyecto

```
src/
├── components/
│   ├── FormularioRecibo.jsx   # Formulario de entrada de datos
│   └── VistaRecibo.jsx        # Renderizado del recibo final
├── App.jsx
├── App.css
└── main.jsx
public/
└── images/
    ├── logos/
    │   └── logo-tpd.png
    ├── banco-pichincha-logo.png
    └── banco-guayaquil-logo.png
```

---

## Funcionalidades destacadas

- **Numeración persistente**: el serial del recibo se guarda en `localStorage` y no se reinicia al recargar la página
- **Formato de montos automático**: si el cobrador escribe `150`, el recibo muestra `$150.00`
- **Fechas formateadas**: se muestran en formato `DD/MM/YYYY` para mayor claridad
- **Compartir por WhatsApp**: genera una captura del recibo y la abre directamente en WhatsApp Web (o la descarga como fallback)
- **Diseño responsivo**: funciona bien en móvil y escritorio

---

## Capturas

<img width="498" height="978" alt="image" src="https://github.com/user-attachments/assets/a362db58-13c2-454f-8fc8-811b6b0f960a" />
<br/>
<img width="896" height="900" alt="image" src="https://github.com/user-attachments/assets/192dac5f-8c82-451f-848e-068781aa2d55" />

---

## Licencia

Uso interno — desarrollado para Tiempo para Dios, Guayaquil, Ecuador.
