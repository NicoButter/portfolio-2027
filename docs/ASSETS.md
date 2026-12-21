# Recursos gráficos

## Organización prevista

La estructura siguiente es una convención para organizar recursos futuros, adaptable a `public/assets/` y a las necesidades de cada incremento; las carpetas vacías no se versionan artificialmente. Durante la infraestructura se usarán recursos provisionales ligeros, contenedores CSS, siluetas o formas geométricas cuando sean necesarios, con la excepción del retrato de Home autorizado para PORTFOLIO-005A. No generar ni descargar imágenes ni incorporar fotografías provisionales de terceros; los recursos definitivos corresponden a la fase de producción visual posterior.

```text
assets/
  images/       # fotografía e imágenes generales
  portraits/    # originales y variantes del retrato humano y cibernético
  layers/       # capas transparentes independientes para composiciones 2.5D
  logos/        # archivos originales y variantes autorizadas de Vetrabyte
  sequences/    # secuencias de imágenes, si se justifican
  projects/     # capturas y recursos por proyecto
```

Agrupar variantes por recurso o proyecto con nombres descriptivos en inglés. Conservar originales y procedencia en un lugar seguro; publicar solo derivados necesarios y autorizados. Registrar fuente, licencia o permiso, versión, dimensiones y uso previsto para cada recurso antes de integrarlo. No asumir derechos sobre fotografías, referencias o marcas.

## Preparación e integración

- Mantener retratos, fondos y capas separados; conservar transparencia y alineación coherente de las capas. El Hero requiere un retrato humano sin despiece; Skills utiliza recursos cibernéticos independientes.
- Utilizar el logo original aprobado sin alterar geometría, proporciones ni tipografía; obtener el archivo fuente antes de preparar variantes o piezas para Proyectos.
- Optimizar formatos y tamaños según uso, priorizando AVIF/WebP donde corresponda y preservando transparencia cuando sea necesaria. Definir dimensiones y alternativas adecuadas; cargar diferidamente recursos pesados fuera del área inicial.
- No incrustar texto, botones ni navegación en imágenes de producción, salvo la excepción del retrato del Hero expresamente aprobado por el propietario con su nombre y el logo de la gorra ya integrados; el resto del contenido y los controles se mantienen en HTML. Proporcionar texto alternativo significativo cuando corresponda y tratar como decorativos los recursos que no aporten contenido.
- Evitar secuencias pesadas sin justificación y evaluación de rendimiento. Verificar calidad, peso y comportamiento responsive en el incremento correspondiente.

Pendientes: obtener el monograma original, retratos adicionales, contenido y capturas autorizados; decidir formatos, variantes y presupuestos concretos durante su integración.

## Retrato aprobado para Home — PORTFOLIO-005A

`public/assets/portraits/hero-nicolas.webp` procede de `hero-section.png`, proporcionado y aprobado por el propietario para el Hero. Es una conversión WebP sin pérdida a 1672 × 941 píxeles; conserva los píxeles de la imagen original, incluidos el nombre y el logo de la gorra. Su uso es el fondo editorial de Home, con prioridad de carga y sin carga diferida. El original permanece fuera del repositorio en la ubicación proporcionada por el propietario.

La composición original es horizontal: al cubrir pantallas verticales se recortan los extremos, por lo que no es posible garantizar que el nombre completo permanezca visible junto al rostro. Evaluar una variante vertical autorizada en una etapa posterior; falta revisión en dispositivos reales o navegador. El monograma original para Developments y los demás recursos siguen pendientes.

## Retrato de About Me

`public/assets/portraits/about-nicolas.webp` es una conversión WebP sin pérdida de 1122 × 1402 píxeles del retrato proporcionado por el propietario para About Me. Se carga diferidamente, conserva el encuadre original y cuenta con texto alternativo en los idiomas preparados.

## Retrato maestro de Skills — PORTFOLIO-005B

`public/assets/portraits/skills-portrait.webp` es la conversión WebP sin pérdida de 768 × 1024 píxeles de la imagen proporcionada y aprobada por el propietario para Skills — Inside My Mind. Es el retrato maestro aprobado para la futura deconstrucción geométrica; se conserva intacta su geometría facial y el original permanece fuera del repositorio. La imagen se carga de forma diferida, con texto alternativo localizado y proporción reservada 3:4. La estructura de Skills permite superponer futuras capas alineadas sin recortar la imagen; no incluye segmentación ni animación en PORTFOLIO-005B.

PORTFOLIO-005C usa la misma URL del WebP como fuente del retrato ensamblado y de las siete capas decorativas. Cada capa ocupa el mismo marco y se recorta en CSS. Los polígonos cubren también el fondo, el cuello y la ropa. El archivo conserva sus 835.094 bytes y se copia una sola vez al build.

## Logos de tecnologías — PORTFOLIO-005E.1

Los 16 SVG de `public/assets/technologies/` son copias locales de [Devicon v2.17.0](https://github.com/devicons/devicon/tree/v2.17.0/icons). La carpeta incluye la [licencia MIT de la colección](../public/assets/technologies/LICENSE-devicon.txt). Los logos identifican las tecnologías de sus respectivos titulares. El sitio no solicita recursos a Devicon durante la ejecución.

| Categoría | Archivos locales y directorios de origen en Devicon |
| --- | --- |
| Frontend | `angular`, `svelte`, `javascript`, `typescript`, `html5`, `css3`, `tailwindcss` |
| Backend | `python`, `java`, `django` |
| Bases de datos | `postgresql` |
| Linux e infraestructura | `linux`, `fedora`, `opensuse`, `nginx`, `git` |

Cada archivo local `<nombre>.svg` corresponde a `icons/<nombre>/<nombre>-original.svg` en la versión indicada, salvo Django, que usa `django-plain.svg`. Los SVG suman 223.338 bytes sin comprimir. Linux aporta 193.922 bytes en su variante original a color.

## Retrato de Leticia — PORTFOLIO-005E.2

`public/assets/portraits/leticia-cyberpunk.webp` deriva exclusivamente del PNG «Leticia_ Guerrera Cyberpunk de Neón» proporcionado por el usuario. Se codificó en WebP con calidad 90 y se retiraron los metadatos. Conserva las dimensiones de 941 × 1672 px y el encuadre, sin retoque facial ni recorte. Pesa 492.958 bytes frente a los 3.004.827 bytes del PNG. La presentación usa ajuste `contain` y un fundido CSS en el borde inferior.

## Vetrabyte Ecosystem — PORTFOLIO-006A

`public/assets/brand/logos/vetrabyte.webp` procede del archivo `logo-2027.png` proporcionado por el propietario. La conversión WebP sin pérdida conserva las dimensiones de 2172 × 724 px, la composición y todos los píxeles comparados. Pesa 811.830 bytes.

| Producto | Directorio bajo `public/assets/projects/` | Recursos pendientes |
| --- | --- | --- |
| Rúnica | `runika/` | Logo original y capturas |
| Caelis | `caelis/` | Logo original y capturas |
| Sonar | `sonar/` | Logo original y capturas |
| Kinetra | `kinetra/` | Logo original y capturas |
| Redux | `redux/` | Logo original y capturas |
| BeaconChat | `beaconchat/` | Logo original y capturas |
| ViajeSeguro | `viajeseguro/` | Logo original y capturas |

Los directorios vacíos quedan documentados para incorporar los recursos confirmados. Por ahora el selector y el panel muestran el nombre comercial de cada producto.

### Tarjetas de presentación de proyectos

Las diez tarjetas proporcionadas por el propietario se convirtieron a WebP con calidad 92, sin recorte ni cambio de dimensiones (1672 × 941 px). Cada una se sirve bajo `public/assets/projects/<proyecto>/presentation.webp` y se carga al seleccionar ese proyecto. Los archivos suman 2.663.802 bytes.

Hay tarjetas para BeaconChat, Caelis, Kinetra, Kinetra Resonance, MisGastos, PetLink, Redux, Rúnica, Sonar y ViajeSeguro.

## Escenario de LAB — PORTFOLIO-007A

`public/assets/lab/lab-setup.webp` procede de `lab-setup-master.png`, proporcionado por el propietario. Se convirtió a WebP con calidad 91, conserva el encuadre de 1672 × 941 px y pesa 278.568 bytes. Los textos, controles y efectos de iluminación son capas independientes.
