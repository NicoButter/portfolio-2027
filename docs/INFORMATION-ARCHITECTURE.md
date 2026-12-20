# Arquitectura de información

Portfolio 2027 es la landing personal y profesional de Nicolas; Vetrabyte es su marca de desarrollo de software y se presenta como parte de su ecosistema de proyectos, no como identidad principal del sitio.

## Secciones y jerarquía

La navegación principal tendrá exclusivamente estos seis destinos, al mismo nivel y en este orden. Los nombres ingleses son una decisión de identidad visual para ambos idiomas; los subtítulos son conceptos, no contenido profesional definitivo.

| Orden | Navegación | Identificador | Subtítulo conceptual | Propósito |
| --- | --- | --- | --- | --- |
| 1 | Home | `#home` | Beyond the Interface | Presentación personal, identidad profesional, retrato editorial y hero cinematográfico. |
| 2 | About Me | `#about` | The Human Behind the Code | Historia personal, trayectoria, relación con la informática y filosofía de desarrollo. |
| 3 | Skills | `#skills` | Inside My Mind | Conocimientos y capacidades tecnológicas; despiece facial cibernético en un incremento posterior. |
| 4 | Developments | `#developments` | Engineering Ideas into Reality | Proyectos, aplicaciones y soluciones; Vetrabyte y su ecosistema, con despiece posterior del logo original. |
| 5 | Lab | `#lab` | Beyond the Known | Investigación, experimentos, prototipos, software libre, documentación técnica, publicaciones e iniciativas futuras. |
| 6 | Contact | `#contact` | Let's Build Something | Contacto profesional, redes y oportunidades de colaboración. |

`src/lib/data/navigation.ts` centraliza los identificadores, nombres y subtítulos tipados. PORTFOLIO-003 utiliza estos datos para crear las seis secciones y sus anclas; todavía no implementa la navegación principal.

## Internacionalización

El idioma predeterminado es `es-AR`; el secundario es `en`. `src/lib/data/content.ts` contiene el tipo `Locale`, el idioma por defecto y textos de interfaz tipados para ambos idiomas. La landing provisional usa el idioma predeterminado, sin selector, persistencia, biblioteca ni mecanismo global de traducción. Los contenidos profesionales definitivos se incorporarán y traducirán únicamente cuando hayan sido proporcionados y aprobados. Los nombres de navegación en inglés se comparten entre ambos idiomas.

## Navegación futura

La navegación usará anclas y enlaces directos a los identificadores anteriores, sin router. Deberá permitir teclado y foco visible, indicar la sección activa de manera accesible y adaptarse a dispositivos móviles desde 320 px. El desplazamiento suave tendrá una alternativa sin movimiento para `prefers-reduced-motion`. Se implementará y validará en incrementos posteriores; en esta etapa existen las secciones y un enlace de Home a About Me, pero no la navegación principal.
