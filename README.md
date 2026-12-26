# Ayudas técnicas en Segovia: el video y cómo se hizo

Video vertical de 2:20 sobre el proceso de contratación SSBS-MINIMA-0041-2026, de Segovia, Antioquia. Muestra los documentos, resalta la frase clave cuando la voz la dice y pone la cifra en grande.

**[Ver el video](pelicula/Ayudas_tecnicas_Segovia.mp4)** · **[Guion](guiones/Guion_voz_completo.txt)** · **[Guía para hacer uno desde el celular](https://www.badplacetowork.com/juanmv/)**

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

## Descargarlo y probarlo

1. Baje el [ZIP](https://github.com/TheChairNerd/denuncia-ciudadana-video/archive/refs/heads/main.zip) y descomprímalo, o clone el repositorio.
2. Instale [Node.js](https://nodejs.org) 22.19 o más nuevo y [FFmpeg](https://ffmpeg.org). Para cambiar la voz, los subtítulos o la música también necesita [Python](https://www.python.org) con `pip install numpy pillow`.
3. Abra una terminal en la carpeta y ejecute:

```
npm install
npm run prueba
```

Queda un video de 6 segundos en `temporal/prueba.mp4`. La primera vez descarga un navegador para dibujar las escenas. Si PowerShell bloquea los scripts, use `npm.cmd` en vez de `npm`.

| Comando | Qué hace |
|---|---|
| `npm run ver` | Abre la vista previa |
| `npm run prueba` | Exporta los primeros 6 segundos |
| `npm run exportar` | Exporta el video completo en `temporal/video.mp4` |

## Usarlo para otro caso

**Con Claude Code.** Ponga sus documentos, el guion y la voz en una carpeta `caso-nuevo/` y abra el proyecto. En la [guía](https://www.badplacetowork.com/juanmv/#descargar) hay un mensaje listo para copiar.

**A mano:**

1. **Textos, cifras y carteles:** `video/escenas_a.js`, `escenas_b.js` y `escenas_c.js`.
2. **Documentos:** ponga los recortes en `video/assets/docs/`. En `docs.json` van el tamaño y la posición de cada resaltado, en proporción de 0 a 1.
3. **Voz:** un clip WAV mono de 48 kHz por escena en `audio/`, numerados desde `00_`. En `audio/tiempos.json` va el segundo en que empieza cada frase.
4. **Tiempo de cada palabra:** con [whisper.cpp](https://github.com/ggml-org/whisper.cpp) y el modelo large-v3-turbo, para cada clip convertido a 16 kHz:

   ```
   whisper-cli -m ggml-large-v3-turbo-q5_0.bin -l es -dtw large.v3.turbo -nfa -ojf -of tiempos-palabras/00_gancho.wav -f 00_gancho_16k.wav
   ```

5. **Subtítulos:** cambie la lista `CAP` al comienzo de `herramientas/subtitulos.py`. `/` separa los grupos, `*` resalta una palabra y `_` salta una. Después:

   ```
   python herramientas/subtitulos.py tiempos-palabras audio/tiempos.json video
   ```

6. **Duración:** el programa anterior la muestra como `dur`. Póngala en los dos `data-duration` de `video/index.html`.
7. **Sonido:** guarde la música en `temporal/music/sb_emergent.mp3` y ejecute en Bash (en Windows, Git Bash):

   ```
   bash herramientas/leer_efectos.sh
   python herramientas/mezclar_audio.py temporal .
   ```

8. **Revisión:** `bash herramientas/ver_fotogramas.sh revision 1 5 10 20` junta esos segundos en una imagen, `temporal/revision.png`.

Los programas están hechos a la medida de este caso. `subtitulos.py` y `mezclar_audio.py` esperan 14 escenas y una canción que cambia en el segundo 193,5. `cortar_voz.py` y `limpiar_documentos.py` tienen escritos los nombres de los clips y las posiciones de los recortes. Con otra cantidad de escenas o con otra música hay que ajustarlos.

## Lo que conviene saber

- Los documentos son recortes tomados de un video anterior, no los PDF originales. No se cambió su texto; solo se quitó el resaltado viejo y se dibujó uno nuevo.
- En los recortes se leen los nombres de dos personas y los NIT de las empresas que participaron en los procesos. No se ven números de cédula.
- «15 de 15 precios»: los recortes incluidos solo muestran uno de los 15, el de la silla de ruedas eléctrica.
- «Alcanza para 2 sillas eléctricas», «Menos del 0,1 % del total» y los puntos alrededor de Segovia se agregaron en la edición y no están en la narración.
- «Cero pesos pagados» es lo que registra el acta al 23 de diciembre de 2026.

Licencias y créditos: [CREDITOS.md](CREDITOS.md).
