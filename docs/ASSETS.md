# Recursos gráficos

## Organización prevista

La estructura siguiente es una convención para organizar recursos futuros, adaptable a `public/assets/` y a las necesidades de cada incremento; las carpetas vacías no se versionan artificialmente. Durante la infraestructura solo se usarán recursos provisionales ligeros, contenedores CSS, siluetas o formas geométricas cuando sean necesarios. No generar ni descargar imágenes ni incorporar fotografías provisionales de terceros; los recursos definitivos corresponden a la fase de producción visual posterior.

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
- No incrustar texto, botones ni navegación en imágenes de producción. Proporcionar texto alternativo significativo cuando corresponda y tratar como decorativos los recursos que no aporten contenido.
- Evitar secuencias pesadas sin justificación y evaluación de rendimiento. Verificar calidad, peso y comportamiento responsive en el incremento correspondiente.

Pendientes: obtener el monograma original, retratos, contenido y capturas autorizados; decidir formatos, variantes y presupuestos concretos durante su integración.
