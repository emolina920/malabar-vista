# Notas Técnicas y Pendientes — Malabar Vista

Documento de seguimiento para decisiones, verificaciones y mejoras pendientes.

## Pendientes de verificación

### m² construidos (verificar contra escritura)
La landing actual indica 596 m² construidos. Una ficha comercial previa indicaba 598 m². Verificar contra escritura oficial de la propiedad antes de amplificar el dato en otros canales (Reels, Meta Ads, portales como JamesEdition o FincaRaíz).

Decisión actual: usar 596 m² en toda la comunicación hasta verificación.

## Mejoras técnicas pendientes

### Versiones .webm de hero videos
Generar versiones .webm de los videos hero (día y noche) para optimización de peso. VP9 produce ~20-30% menos peso que MP4 para calidad equivalente y es soportado por Chrome y Firefox.

Comando ffmpeg sugerido:

    ffmpeg -i fotos/hero-dia.mp4 -c:v libvpx-vp9 -crf 35 -b:v 0 -an fotos/hero-dia.webm
    ffmpeg -i fotos/hero-noche.mp4 -c:v libvpx-vp9 -crf 35 -b:v 0 -an fotos/hero-noche.webm

Después de generar, agregar las líneas <source type="video/webm"> en el HTML de los hero videos (antes de las líneas .mp4 actuales) para que navegadores compatibles las prefieran.

### Imagen OG optimizada
La meta tag og:image actualmente apunta a galeria-1.jpg (4000x2252, ~varios MB). Para social sharing más rápido, generar una versión específica 1200x630 (~80-150KB) y actualizar las meta tags og:image, og:image:width, og:image:height y twitter:image.

Archivo sugerido: fotos/og-image.jpg

### CDN externo para assets pesados
Existen videos del proyecto sin comprimir que superan 40MB (ejemplo: "Malabar Pereira 1.mp4" — 48 MB). Estos NO deben subirse al repo Git ni con LFS (consumen quota rápidamente).

Opciones de hosting recomendadas para assets pesados:
- Vercel Blob (mismo proveedor del deploy, integración fácil)
- Cloudflare R2 ($0.015/GB egress, muy barato a escala)
- Bunny CDN (alternativa LATAM)

Cuando se publiquen Reels y materiales pesados en redes, los videos master deberían vivir en CDN externo, no en el repo.

## Histórico de decisiones de copy

### Removido en revisión mayo 2026
- "Precio negociable" (debilita oferta luxury)
- "Sin intermediarios" (señala amateurismo en luxury internacional)
- "Sujeto a negociación" en footer (mismo mensaje implícito)
- Claim "12%+ annual appreciation" (sin fuente verificable, exposición SIC bajo Ley 1480)
- Stat "0% Valorización anual" (sin fuente)
- Stat "#1 Sector más exclusivo" (sin ranking oficial)

### Mantener si reaparece en sugerencias futuras
- "Venta directa por propietario" (defendible, es real)
- USD equivalente con disclaimer de TRM al momento de consulta
