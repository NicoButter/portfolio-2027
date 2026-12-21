# Dirección visual

## Concepto

**Beyond the Interface** combina la elegancia y el ritmo cinematográfico de las presentaciones de Apple, la estética cibernética de Ghost in the Shell y la identidad original de Vetrabyte como marca secundaria de Nicolas. Fotografía editorial premium, tipografía de gran formato y minimalismo arquitectónico conviven con momentos de maximalismo visual. Estas referencias orientan la dirección artística, no implican copiar obras o recursos.

## Paleta inicial

| Nombre | Valor |
| --- | --- |
| Obsidiana | `#040B15` |
| Azul profundo | `#08203B` |
| Azul eléctrico | `#005BFF` |
| Cian | `#00D9FF` |
| Titanio | `#F5F8FC` |

La paleta implementada y sus roles de contraste se detallan en [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).

## Secciones

- **Home — Beyond the Interface:** pantalla completa y composición editorial; retrato humano hiperrealista de Nicolas con gorra negra identificada con Vetrabyte y ropa negra contemporánea, luz azul eléctrica y cian. La identidad personal de Nicolas ocupa el primer plano; navegación minimalista, “Beyond the Interface”, “Portfolio 2027” e indicador de desplazamiento. Sin despiece cibernético en el retrato del Hero. PORTFOLIO-005A utiliza la imagen horizontal proporcionada por el propietario, que incluye el nombre y el logo de la gorra; los demás textos y controles son HTML. El encuadre móvil requiere revisión y podría necesitar una variante vertical autorizada.
- **About Me — The Human Behind the Code:** presentación profesional, trayectoria, filosofía de desarrollo e identidad tecnológica basadas en contenido confirmado.
- **Skills — Inside My Mind:** el retrato maestro cibernético se ensambla con el WebP completo para conservar la imagen sin costuras. PORTFOLIO-005D/E reutiliza los siete recortes de PORTFOLIO-005C y los separa alrededor del eje central al desplazar la página. Las seis categorías aparecen como etiquetas HTML con líneas cian que apuntan a la frente, los ojos, los laterales y la mandíbula. La nariz conserva su movimiento propio. En pantallas con espacio suficiente se fija el escenario debajo de la navegación; en móvil, el retrato y la revelación de etiquetas ocupan el flujo vertical. Con movimiento reducido se muestra el retrato completo y todas las categorías desde el inicio.
- **Developments — From Ideas to Reality:** catálogo editorial de Vetrabyte con el logo original en el encabezado, un selector espacioso y un único panel de proyecto. La dirección aprobada en 006A sustituye el despiece del monograma por una transición de desplazamiento y escala del logo. En 006B el logo se presenta centrado y, al desplazar la página, ocupa su lugar natural en el encabezado mientras aparece la galería como un conjunto. El panel admite descripción, tecnologías, capturas y enlaces cuando se confirmen.
- **Lab — Where Ideas Begin:** el escritorio recreado ocupa todo el ancho. Tres pantallas y los discos abren paneles introductorios; la lámpara alterna la iluminación. Las zonas siguen el encuadre del WebP y se complementan con controles de texto en móvil. El enfoque de cada objeto se logra con una máscara CSS; GSAP se reserva para la entrada de la luz ambiental.
- **Contact — The Final Connection:** cierre editorial sobre negro profundo, con encabezado monumental, luz azul de baja intensidad y una firma personal. La revelación de entrada se ejecuta una vez, sin fijar el scroll. El resplandor sigue únicamente al puntero compatible; con movimiento reducido se conserva la composición estática. Los destinos confirmados se configuran en `src/lib/data/contact.ts`. Mientras falte el correo, la invitación permanece visible como texto.

La fase de infraestructura utiliza únicamente recursos provisionales ligeros, contenedores CSS, siluetas o formas geométricas cuando sean necesarios; no se generan ni descargan imágenes ni se emplean fotografías provisionales de terceros. Los recursos definitivos se producirán en la fase visual posterior, con la excepción del retrato de Home autorizado para PORTFOLIO-005A.

El logo original debe conservar geometría, proporciones y tipografía; no reconstruirlo ni reinterpretarlo. El monograma original y los retratos adicionales aún deben proporcionarse o aprobarse. Los textos, botones y navegación serán elementos HTML, no parte de imágenes de producción. El movimiento debe ser reversible y contar con una presentación estática accesible.

### Entorno digital de Skills — PORTFOLIO-005E.1

El escenario combina una luz ambiental azul y cian, una retícula técnica con circuitos y nodos, anotaciones de Python, JavaScript, SQL y Linux, y un núcleo de anillos detrás del rostro. La timeline de Skills aumenta la luz, descubre la geometría y revela los logos en secuencia con sus respectivas categorías. Los fragmentos reutilizan los recortes aprobados y ganan perspectiva, profundidad y una luz de borde discreta. El ensamblaje conserva el WebP completo y mantiene el núcleo oculto.

En tablet se omiten las anotaciones y se modera la profundidad. En móvil, las categorías y sus tecnologías se leen en flujo vertical, acompañadas por un fondo simplificado. Con movimiento reducido, el retrato permanece ensamblado y las categorías y los logos se muestran juntos desde el inicio.

### The Human Exception — PORTFOLIO-005E.2

El retrato ensamblado de Nicolas abre la escena. Tras la separación y la revelación de las categorías, las siete piezas toman direcciones distintas y se desvanecen antes del 70 %. El núcleo cede el centro al retrato de Leticia, situado detrás de las piezas. Las categorías y las tecnologías conservan su posición lateral en pantallas amplias y pasan al flujo vertical en móvil.

El cierre presenta «The Human Exception» como un gesto personal. Los indicadores humorísticos pertenecen únicamente a ese cierre. La misma timeline controla la salida, el retrato y el texto, y permite reconstruir la imagen original al invertir el scroll. Con movimiento reducido, ambos retratos, las categorías y el cierre aparecen en una composición estática.


### Entrada de marca de Developments — PORTFOLIO-006B

Una timeline reversible con ScrollTrigger y scrub mantiene el logo centrado durante la introducción, lo desplaza y escala hacia su contenedor en el encabezado y revela después el selector y el panel en conjunto. El movimiento se calcula sobre las medidas del contenedor en el layout, cuyo lugar permanece reservado. En escritorio se aplica una fijación breve mediante transformación cuando el escenario cabe debajo de la navegación. En tablet y móvil el recorrido se acorta y la sección permanece en el flujo. Con movimiento reducido, la vista comienza en la composición final de 006A.
