# Discover Segovia – ITW Project

An unofficial presentation of Segovia made as an academic project. It is not an official tourism or municipal website.


## Team Contributions

| Member | Contribution |
|---|---|
| **Álvaro Mercado (team leader)** | Development of the HTML structure for three pages (`index.html`, `history.html` and `sightseeing.html`); development of `base.css` (CSS variables, colour palette, typography and global styles); implementation and maintenance of shared styles; content corrections and team coordination. |
| **Carlos Castro** | Development of the HTML structure for two pages (`contact.html` and `events.html`); development of `layout.css` (page layouts and responsive design); implementation of `menu.js` (interactive navigation and mobile menu); development of `print.css`. |
| **Rubén Granados** | Development of the HTML structure for two pages (`living-in-segovia.html` and `services.html`); development of `components.css` (reusable components and their styles); CSS optimisation and code refactoring; HTML/CSS debugging and W3C validation. |

## Structure

```
segovia/
├── index.html              Home page (landing with photos)
├── history.html            History and notable people
├── sightseeing.html        Monuments, nature and surroundings
├── events.html             Events, calendar and news
├── services.html           Food, restaurants and accommodation
├── living-in-segovia.html  Section for residents
├── contact.html            Tourist office, opening hours, map and form
├── css/
│   ├── base.css            Variables, reset, typography, links, accessibility
│   ├── layout.css          Fixed header, global menu, multi-column grid, footer
│   ├── components.css      Hero, cards, gallery, tables, form, effects
│   └── print.css           Print styles
├── js/
│   └── menu.js             Responsive hamburger-menu behaviour
└── img/
    ├── logo.png            Project logo
    ├── home/
    ├── history/
    ├── monuments/
    ├── events/
    ├── services/
    └── video/              Background video (poster reuses img/home/aqueduct.jpg)
```

## How the requirements are met

| Requirement | Where |
|---|---|
| At least 6 documents | 7 HTML pages |
| Fixed global navigation | `nav.main-menu` inside `header.site-header`, identical on every page |
| Fixed header | `position: sticky` on `.site-header` (layout.css) |
| Footer | `footer.site-footer` on every page |
| Images | Hero, gallery, cards and `figure` in each section |
| Multi-column layout | CSS Grid with `grid-template-areas` on `.page` (3 columns on desktop, 2 on tablet, 1 on mobile) |
| No tables for layout | Tables only contain data (calendar, opening hours, accommodation) |
| Semantic HTML5 | `header`, `nav`, `main`, `article`, `section`, `aside`, `footer`, `figure`, `time`, `address`, `details`… |



## Validation

All seven HTML pages and the four CSS files were checked with the W3C validators on 5/12/2026:

- HTML: https://validator.w3.org/ — 0 errors
- CSS: https://jigsaw.w3.org/css-validator/ — 0 errors

The site was also tested at 320, 768 and 1366 px, without JavaScript and in print preview.

## Image credits

Most photos were resized and compressed with Squoosh. Credits name the original authors; cropping, resizing and format conversion were made for this academic site. The credited creators do not endorse it. Most photos come from Wikimedia Commons. The exceptions are `img/services/restaurant-4.jpg` (own photo), the background video (Pexels) and the logo (generated with ChatGPT).

| Local file | Author | Source | Licence |
|---|---|---|---|
| `img/home/aqueduct.jpg` | Coralma | [Aqueduct of Segovia](https://commons.wikimedia.org/wiki/File:Acueducto_de_Segovia,_Castilla_y_Le%C3%B3n.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `img/home/gallery-1.jpg` | Tremaya | [Aqueduct at night](https://commons.wikimedia.org/wiki/File:Segovia_Acueducto_de_noche.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `img/home/gallery-2.jpg` | nat_ka (uploaded by Montrealais) | [Segovia](https://commons.wikimedia.org/wiki/File:Segovia.jpg) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| `img/home/gallery-3.jpg` | Óscar Ibáñez Fernández | [Segovia Cathedral](https://commons.wikimedia.org/wiki/File:Catedral_de_Segovia.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `img/home/gallery-4.jpg` | Pelayo2 | [Riaza Plaza Mayor](https://commons.wikimedia.org/wiki/File:RiazaPMayor_25.8.2002.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `img/home/gallery-5.jpg` | DavidDaguerro | [Jewish quarter walls](https://commons.wikimedia.org/wiki/File:Segovia-murallas-barrio-judio-DavidDaguerro.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `img/home/gallery-6.jpg` | DavidDaguerro | [Puerta de San Andrés](https://commons.wikimedia.org/wiki/File:Segovia-Puerta-de-San-Andres-DavidDaguerro.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `img/history/old-aqueduct.jpg` | Juan Laurent; Rijksmuseum collection | [Historical photograph of the Aqueduct](https://commons.wikimedia.org/wiki/File:Aquaduct_van_Segovia_door_Juan_Laurent_(titel_op_object),_RP-F-00-8031.jpg) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `img/monuments/alcazar.jpg` | Diego Delso | [Alcázar at sunrise](https://commons.wikimedia.org/wiki/File:Alc%C3%A1zar,_Segovia,_Espa%C3%B1a,_2024-06-14,_DD_04-06_HDR.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `img/monuments/aqueduct.jpg` | Maki mapple 02 | [Acueductos de Segovia](https://commons.wikimedia.org/wiki/File:Acueductos_de_Segovia.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `img/monuments/aqueduct-mobile.jpg` | Maki mapple 02 | [Acueductos de Segovia](https://commons.wikimedia.org/wiki/File:Acueductos_de_Segovia.jpg), resized from `img/monuments/aqueduct.jpg` | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `img/monuments/cathedral.jpg` | Diego Delso | [Cathedral above the valley](https://commons.wikimedia.org/wiki/File:Catedral,_Segovia,_Espa%C3%B1a,_2024-06-14,_DD_01-03_HDR.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `img/monuments/la-granja.jpg` | Pelayo2 | [La Granja gardens](https://commons.wikimedia.org/wiki/File:Jardines_La_Granja22-7-2003.JPG) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `img/monuments/pedraza.jpg` | Jsanchezes | [Pedraza square](https://commons.wikimedia.org/wiki/File:Pedraza_plaza.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `img/monuments/duraton-gorges.jpg` | Jsanchezes | [Duratón meander](https://commons.wikimedia.org/wiki/File:Hoces_duraton_meandro.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `img/monuments/hoces.jpg` | Carlos Delgado | [Hoces del río Duratón](https://commons.wikimedia.org/wiki/File:Hoces_del_r%C3%ADo_Durat%C3%B3n_-_03.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `img/events/titirimundi.jpg` | Rafael Ibáñez Fernández | [Andrea's carousel at Titirimundi](https://commons.wikimedia.org/wiki/File:Le_Man%C3%A9ge_d%27Andrea_tomado_desde_el_acueducto.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `img/services/Plaza_mayor.webp` | Gryffindor | [Plaza Mayor Segovia 1](https://commons.wikimedia.org/wiki/File:Plaza_Mayor_Segovia_1.JPG) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `img/services/town-hall.jpg` | Gryffindor; stitched by Marku1988 | [Plaza Mayor Segovia](https://commons.wikimedia.org/wiki/File:Plaza_Mayor_Segovia.JPG) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `img/services/Cochinillo_Asado_Segoviano.jpg` | Diegoml1933 | [Cochinillo Asado Segoviano](https://commons.wikimedia.org/wiki/File:Cochinillo_Asado_Segoviano.jpg) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `img/services/judiones.webp` | Anaa.03 | [Judiones de La Granja](https://commons.wikimedia.org/wiki/File:Judiones_de_La_Granja.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `img/services/ponche.webp` | MiguelAlanCS | [Ponchesegovia](https://commons.wikimedia.org/wiki/File:Ponchesegovia.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `img/services/restaurant-2.jpg` | Zarateman | [Casa Duque](https://commons.wikimedia.org/wiki/File:Segovia_-_Casa_Duque.jpg) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `img/services/restaurant-3.jpg` | Zarateman | [Mesón de Cándido](https://commons.wikimedia.org/wiki/File:Segovia_-_Meson_de_Candido_1.jpg) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `img/services/restaurant-4.jpg` | Álvaro Mercado | Photo by Álvaro Mercado (own work) | Own work; no external licence |
| `img/video/video_background.mp4` | Steven HAuse | [Aerial view of the Alcázar of Segovia](https://www.pexels.com/es-es/video/ciudad-paisaje-punto-de-referencia-edificio-27650786/) (Pexels) | [Pexels License](https://www.pexels.com/license/) |
| `img/logo.png` | Generated with ChatGPT | AI-generated image for this project | No external licence |

The video poster reuses `img/home/aqueduct.jpg` and has the same credit. All Creative Commons source pages and licences are linked above.

## Factual sources

Contact details, opening hours and admission prices on the Contact page refer to the official sites of the [Segovia Visitor Reception Centre](https://www.turismodesegovia.com/en/tourist-services/visitors-reception-centre), [Segovia City Council](https://segovia.es/index.php/contacto), the [Alcázar](https://www.alcazardesegovia.com/) ([tickets](https://entradas.alcazardesegovia.com/es/1675-web-abonos)) and the [Cathedral](https://catedralsegovia.es/horarios-y-tarifas/). Hours and prices can change; check the linked institutions before visiting. The facility opening hours and waste-collection information on the Living in Segovia page are sample data for this academic project.

- Aqueduct date, 167 arches, about 20,400 blocks and about 15 km: Junta de Castilla y León, leaflet "El acueducto de Segovia": https://jcyl.es/jcyl/patrimoniocultural/GuiaLugaresArqueologicos/wp-content/uploads/2022/11/Folleto-acueducto-2.pdf
- Acebeda river and blocks without mortar: Spain.info: https://www.spain.info/es/lugares-interes/acueducto-segovia
- Arches destroyed in 1072 and rebuilt in the 15th century: Wikipedia, "Aqueduct of Segovia": https://en.wikipedia.org/wiki/Aqueduct_of_Segovia
- Aqueduct in use until 1973: El Debate: https://www.eldebate.com/historia/20241008/espana-turquia-siete-acueductos-romanos-han-llegado-nuestros-dias_233806_amp.html
- Antonio Machado, "Proverbios y cantares" XXIV, *Nuevas canciones*: Wikisource: https://es.wikisource.org/wiki/Proverbios_y_cantares_(Nuevas_canciones)
- Publication year of *Nuevas canciones* (1924): escritores.org: https://www.escritores.org/recursos-para-escritores/recursos-1/colaboraciones/39780-centenarias-canciones-de-machado
- San Frutos festival (annual, October): https://www.turismodesegovia.com/es/agenda/eventos/san-frutos-2026
- News items: City Council reports on [Aqueduct lighting](https://www.segovia.es/area/obras-servicios-e-infraestructuras-municipales/actualidad/noticias/el-ayuntamiento-inicia-1) and [Heritage Nights](https://segovia.es/actualidad/noticias/segovia-celebra-las-noches-del-patrimonio-con-una-programacion-que-une-historia).
- Opening hours, prices and phone numbers of the Alcázar and the Cathedral: Segovia Tourism, monument opening hours (March 2026): https://www.turismodesegovia.com/sites/default/files/Media/Files/2026-03/Horarios%20de%20monumentos%20marzo%202026.pdf

## Use of AI tools

We used AI tools during the project and want to be transparent about how:

Design advice (Claude): choosing the colour palette (with contrast checks), the typography and the font sizes of the site.

Images and logo: advice on where to find freely licensed images (Wikimedia Commons, Pexels) and how to credit them; the logo was generated with ChatGPT.

Code assistance: advice on how to organise the project's folder structure, help with resolving occasional coding questions, correcting specific issues and writing or improving code comments. The code itself was written by the team.
