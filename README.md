# Ayudas técnicas en Segovia: el video y cómo se hizo

Video vertical de 2:20 sobre el proceso de contratación SSBS-MINIMA-0041-2026, de Segovia, Antioquia. Muestra los documentos, resalta la frase clave cuando la voz la dice y pone la cifra en grande.

**[Ver el video](pelicula/Ayudas_tecnicas_Segovia.mp4)** · **[Guion](guiones/Guion_voz_completo.txt)** · **[Guía para hacer uno desde el celular](guia/)**

## Qué hay en cada carpeta

| Carpeta | Contenido |
|---|---|
| `pelicula/` | El video terminado, en 1080×1920 |
| `guiones/` | El texto de la voz, versión larga y corta |
| `audio/` | La narración cortada en 14 clips y sus tiempos |
| `tiempos-palabras/` | El segundo exacto de cada palabra, medido con Whisper |
| `video/` | El video como página web animada: 14 escenas, estilos, documentos y mezcla de audio |
| `herramientas/` | Los programas que cortan la voz, limpian los documentos, crean los subtítulos y mezclan el audio |
| `guia/` | La página que enseña a hacer estos videos desde un celular |

## Con qué se hizo

- **Claude Code** escribió las escenas y los programas.
- **HyperFrames** convierte la página animada en un MP4.
- **GSAP** mueve los textos, los sellos y los documentos.
- **ElevenLabs** hizo la voz.
- **Whisper** (whisper.cpp) midió en qué momento se dice cada palabra.
- **FFmpeg** y **Python** (NumPy, Pillow) hicieron la mezcla de sonido y las imágenes.

## Exportar el video en un computador

Necesita [Node.js](https://nodejs.org) y [FFmpeg](https://ffmpeg.org).

```
npm install
npm run ver
npm run prueba
npm run exportar
```

`ver` abre la vista previa, `prueba` exporta los primeros 6 segundos y `exportar` hace el video completo en `temporal/video.mp4`.

## Cambiarlo para otro caso

1. Cambie los textos y las cifras en `video/escenas_a.js`, `escenas_b.js` y `escenas_c.js`.
2. Ponga los recortes nuevos en `video/assets/docs/`. En `docs.json` va la posición de cada resaltado.
3. Ponga la voz nueva en `audio/`, mida las palabras con Whisper y ejecute `python herramientas/subtitulos.py tiempos-palabras audio/tiempos.json video`.
4. Guarde la música en `temporal/music/sb_emergent.mp3`. Después ejecute `bash herramientas/leer_efectos.sh` y `python herramientas/mezclar_audio.py temporal .`

`cortar_voz.py` y `limpiar_documentos.py` están hechos a la medida de este caso: tienen los nombres de los clips y las posiciones de los recortes escritos adentro.

## Lo que conviene saber

- Los documentos son recortes tomados de un video anterior, no los PDF originales. No se cambió su texto; solo se quitó el resaltado viejo y se dibujó uno nuevo.
- En los recortes se leen los nombres de dos personas y los NIT de las empresas que participaron en los procesos. No se ven números de cédula.
- «15 de 15 precios»: los recortes incluidos solo muestran uno de los 15, el de la silla de ruedas eléctrica.
- «Alcanza para 2 sillas eléctricas», «Menos del 0,1 % del total» y los puntos alrededor de Segovia se agregaron en la edición y no están en la narración.
- «Cero pesos pagados» es lo que registra el acta al 23 de diciembre de 2026.

Licencias y créditos: [CREDITOS.md](CREDITOS.md).
