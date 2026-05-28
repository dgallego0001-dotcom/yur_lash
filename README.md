# YurLash · Técnica Colombiana 💛🌸

Proyecto de diseño e impresión de **tarjeta de presentación troquelada** (die-cut) en forma de ojo/almendra para el negocio de extensiones de pestañas **YurLash - Técnica Colombiana**, basado en Waukegan, IL.

---

## 📁 Estructura del proyecto

```
yurlash/
├── generate.mjs          # Script Node.js para generar imágenes con IA (Flux 1.1 Pro)
├── logo.jpg              # Diseño del frente de la tarjeta (logo YurLash)
├── back_eye_style.png    # Fondo del reverso (mármol rosa + marco dorado, generado con IA)
├── back_final.png        # Versión final del reverso
├── front_final.png       # Versión final del frente
├── datos.jpg             # Imagen con datos de contacto (@yur_lash, teléfono, ubicación)
├── qr.jpg                # Código QR de WhatsApp
├── idea.png              # Concepto inicial del diseño
├── package.json          # Dependencias Node.js
└── @yur_lash (1).pdf     # PDF listo para imprenta (con sangrado y marcas de corte)
```

---

## 🖨️ Especificaciones de impresión

| Parámetro        | Valor                        |
|------------------|------------------------------|
| Forma            | Troquelado ojo/almendra      |
| Tamaño canvas    | 9.6 × 6.1 cm (con sangrado) |
| Cantidad         | 1,000 tarjetas               |
| Formato de salida | PDF para impresión (RGB)    |
| Marcas de corte  | Incluidas                    |

---

## ✨ Diseño

### Frente
Logo de YurLash con ojo dramático, pestañas, ceja dorada y fondo de mármol rosa. Texto *"YurLash / Técnica Colombiana"* y silueta de Colombia.

### Reverso
Fondo de mármol rosa con marco ovalado dorado y ornamentos en las esquinas. Incluye:
- 📱 Redes sociales: `@yur_lash` (Instagram & TikTok)
- 📞 Teléfono: (224) 280-6068
- 📍 Ubicación: Waukegan IL 🇺🇸
- 🗓️ CTA: *"Agenda tu cita"*
- 🔲 Código QR de WhatsApp
- 💛 Tagline: *"Realza tu mirada, empodera tu esencia."*

---

## 🤖 Generación de imágenes con IA

Las imágenes de fondo fueron generadas con **Flux 1.1 Pro** via Replicate API.

### Requisitos

```bash
npm install
```

### Uso

```bash
REPLICATE_API_TOKEN=your_token node generate.mjs "tu prompt aquí" output.png
```

---

## 📬 Contacto

**Instagram / TikTok:** [@yur_lash](https://www.instagram.com/yur_lash)  
**WhatsApp:** (224) 280-6068  
**Ubicación:** Waukegan, IL 🇺🇸
