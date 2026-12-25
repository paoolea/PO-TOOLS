<p align="center">
  <a href="https://tools.paoolea.com"><img src="site/img/og/home.jpg" alt="PO Tools for TouchDesigner" width="100%"></a>
</p>

# PO Tools

**Native TouchDesigner tools by Pao Olea**: depth of field, glass, film look, lens light, GPU particles, camera shots and palettes. Install and update them from inside TouchDesigner.

**Herramientas nativas para TouchDesigner de Pao Olea**: profundidad de campo, vidrio, look de cine, luz de lente, partículas GPU, planos de cámara y paletas. Se instalan y actualizan desde dentro de TouchDesigner.

<p align="center">
  <a href="https://github.com/paoolea/PO-TOOLS/raw/main/PO_Tools.tox"><img src="https://img.shields.io/badge/%E2%AC%87%20Download-PO__Tools.tox-B3E0A3?style=for-the-badge&labelColor=0E0E0E" alt="Download PO_Tools.tox" height="44"></a>
</p>

<p align="center">
  <a href="https://tools.paoolea.com"><img src="https://img.shields.io/badge/Website-tools.paoolea.com-ededeb?style=flat-square&labelColor=0E0E0E" alt="Website"></a>
  <a href="https://tools.paoolea.com/docs/"><img src="https://img.shields.io/badge/Docs-every%20parameter-ededeb?style=flat-square&labelColor=0E0E0E" alt="Docs"></a>
  <a href="https://youtu.be/sGx2FHjw8ro"><img src="https://img.shields.io/badge/YouTube-watch%20the%20video-ededeb?style=flat-square&labelColor=0E0E0E" alt="YouTube"></a>
  <a href="https://www.patreon.com/pao_olea"><img src="https://img.shields.io/badge/Patreon-full%20kit-B39AD0?style=flat-square&labelColor=0E0E0E" alt="Patreon"></a>
</p>

<p align="center"><b><a href="https://github.com/paoolea/PO-TOOLS/raw/main/PO_Tools.tox">Download PO_Tools.tox</a></b> · drag it into the root (<code>/</code>) of your TouchDesigner project<br>arrástralo a la raíz (<code>/</code>) de tu proyecto de TouchDesigner</p>

---

## Video

<p align="center">
  <a href="https://youtu.be/sGx2FHjw8ro"><img src=".github/readme/video.jpg" alt="Watch the PO Tools video on YouTube" width="85%"></a><br>
  <a href="https://youtu.be/sGx2FHjw8ro"><b>▶ Watch on YouTube · Ver en YouTube</b></a>
</p>

Every tool in action, from installing PO Tools to a finished look.
Cada herramienta en acción, desde instalar PO Tools hasta un look terminado.

---

## Tools · Herramientas

Connect them in this order after your Render TOP: **Render TOP → DOF → Lens FX → Movie → Glass**. Particles lives inside your scene; Shots and Palette work on top of everything.
Conéctalas en este orden después de tu Render TOP: **Render TOP → DOF → Lens FX → Movie → Glass**. Particles va dentro de tu escena; Shots y Palette trabajan sobre todo.

| # | Tool | What it does | Qué hace | Access |
|---|---|---|---|---|
| 01 | **[Particles](https://tools.paoolea.com/tools/particles/)** | Floating GPU particles that live inside your scene | Partículas GPU que flotan dentro de tu escena | Free |
| 02 | **[DOF](https://tools.paoolea.com/tools/dof/)** | Real depth of field with cinematic bokeh | Profundidad de campo real con bokeh de cine | Patreon |
| 03 | **[Lens FX](https://tools.paoolea.com/tools/lens-fx/)** | Bloom, flares, vignette and grain | Bloom, destellos, viñeta y grano | Free |
| 04 | **[Movie](https://tools.paoolea.com/tools/movie/)** | A film look in one node: grade, halation, lens and frame | Look de cine en un solo nodo: color, halación, lente y formato | Patreon |
| 05 | **[Glass](https://tools.paoolea.com/tools/glass/)** | Look at your scene through glass | Mira tu escena a través de un vidrio | Patreon |
| 06 | **[Palette](https://tools.paoolea.com/tools/palette/)** | Extract a color palette from any image (HEX, PNG, ASE, JSON) | Extrae la paleta de cualquier imagen (HEX, PNG, ASE, JSON) | Free |
| 07 | **[Shots](https://tools.paoolea.com/tools/shots/)** | Camera shots, cues, timeline and scenes | Planos de cámara, cues, línea de tiempo y escenas | Patreon |
| 08 | **[PO Bar](https://tools.paoolea.com/tools/po-bar/)** | All your PO tools one click away, in TouchDesigner's top bar | Todas tus herramientas PO a un clic, en la barra superior de TD | Free |
| 09 | **Patterns** | Cut your image into pieces: strips, rings, hexagons and mirror mosaics | Corta tu imagen en piezas: franjas, anillos, hexágonos y mosaicos de espejos | Soon · Pronto |
| · | **Hub** | Every tool in one window (comes inside PO Tools) | Todas las herramientas en una ventana (viene en PO Tools) | Free |

Patreon tools are for members from the **Traveler** tier up (Shots from **Adventurer**) and are not in this repository: install them from the installer with **Sign in with Patreon**.
Las herramientas de Patreon son para mecenas desde el nivel **Traveler** (Shots desde **Adventurer**) y no están en este repositorio: se instalan desde el instalador con **Sign in with Patreon**.

---

## Install (English)

1. Download **[`PO_Tools.tox`](https://github.com/paoolea/PO-TOOLS/raw/main/PO_Tools.tox)** (click, it downloads directly).
2. Drag it into the **root** of your TouchDesigner project (`/`).
3. The **PO Bar** appears in TouchDesigner's top bar (next to *New Layout*).
4. The **installer** opens by itself the first time. Later, open it with the **download icon** on the PO Bar, or with **Open installer** on the `/PO_Tools` parameters.
5. Tick the tools you want and press **Install selected**. They are downloaded, checked (sha256) and saved in your user palette folder (`Derivative/Palette/PO_Tools`), so they are ready in all your projects. Nothing is added to your network yet.
6. In any network, press **+** on the PO Bar and click a tool to add it there.
7. Tools arrive **turned off and with clean values**: open the tool's panel and turn on **Active**.

**Patreon tools:** in the installer press **Sign in with Patreon** (bottom right). Sign in in your browser, go back to TouchDesigner and the Patreon tools can be installed like the free ones. Access lasts 14 days, then sign in again with one click.
If you have a Patreon pack (`.zip`), you can also use **Install from file**.

**Updates:** press the **reload icon** above the list. Tools with a new version show *Update available*; press **Update all**.

**Remove:** tick downloaded tools and press **Remove selected**. They leave your library (a copy is kept in `_removed`); tools already in your networks stay there.

**Using the PO Bar**
- Click an icon: open the tool's panel.
- Right-click: turn the tool on / off (green = on).
- Hover: short description of the tool.
- **+**: add a tool from your library to the network you are looking at.
- **Download icon**: open the installer.
- **Hub**: open all the tools in one window.

## Instalación (Español)

1. Descarga **[`PO_Tools.tox`](https://github.com/paoolea/PO-TOOLS/raw/main/PO_Tools.tox)** (clic y se descarga directo).
2. Arrástralo a la **raíz** de tu proyecto de TouchDesigner (`/`).
3. La **PO Bar** aparece en la barra superior de TouchDesigner (junto a *New Layout*).
4. El **instalador** se abre solo la primera vez. Después lo abres con el **icono de descarga** de la PO Bar, o con **Open installer** en los parámetros de `/PO_Tools`.
5. Marca las herramientas que quieres y presiona **Install selected**. Se descargan, se verifican (sha256) y se guardan en tu carpeta de paleta de usuario (`Derivative/Palette/PO_Tools`), así quedan listas en todos tus proyectos. Todavía no se agregan a tu red.
6. En cualquier red, presiona **+** en la PO Bar y haz clic en una herramienta para agregarla ahí.
7. Las herramientas llegan **apagadas y con valores limpios**: abre el panel de la herramienta y enciende **Active**.

**Herramientas de Patreon:** en el instalador presiona **Sign in with Patreon** (abajo a la derecha). Entra en tu navegador, vuelve a TouchDesigner y las herramientas de Patreon se instalan igual que las gratis. El acceso dura 14 días; después vuelves a entrar con un clic.
Si tienes un pack de Patreon (`.zip`), también puedes usar **Install from file**.

**Actualizaciones:** presiona el **icono de recargar** sobre la lista. Las herramientas con versión nueva muestran *Update available*; presiona **Update all**.

**Quitar:** marca herramientas descargadas y presiona **Remove selected**. Salen de tu librería (queda una copia en `_removed`); las que ya pusiste en tus redes se quedan ahí.

**Uso de la PO Bar**
- Clic en un icono: abre el panel de la herramienta.
- Clic derecho: activa / desactiva la herramienta (verde = activa).
- Pasar el mouse: descripción corta de la herramienta.
- **+**: agrega una herramienta de tu librería a la red que estás mirando.
- **Icono de descarga**: abre el instalador.
- **Hub**: abre todas las herramientas en una sola ventana.

---

## Documentation · Documentación

How each tool works inside, how to connect it and what every parameter does: **[tools.paoolea.com/docs](https://tools.paoolea.com/docs/)** · [en español](https://tools.paoolea.com/es/docs/)

One page per tool, plus **[What's new](https://tools.paoolea.com/docs/changelog/)** · [Novedades](https://tools.paoolea.com/es/docs/changelog/)

## Report a problem · Reportar un problema

Something not working? **[Open an issue](https://github.com/paoolea/PO-TOOLS/issues/new/choose)** with the tool, its version, your TouchDesigner version and a screenshot.
¿Algo no funciona? **[Abre un issue](https://github.com/paoolea/PO-TOOLS/issues/new/choose)** con la herramienta, su versión, tu versión de TouchDesigner y una captura.

## Requirements · Requisitos

- TouchDesigner **2025.33230** or newer · o más nueva
- Windows and macOS (installer 0.1.7 or newer) · Windows y macOS (instalador 0.1.7 o más nuevo)

## Repository · Repositorio

```
PO_Tools.tox      base: PO Bar + Hub + Installer
manifest.json     list of tools, versions and sha256 (read by the installer)
tools/            free tools (.tox)
site/             website tools.paoolea.com (generated pages, css, js, images)
web/              website templates and build script (node web/build_site.mjs)
LICENSE.md        license / licencia
```

## Credits · Créditos

The DOF tool is based on ideas from:
- Jorge Jimenez, *Next Generation Post Processing in Call of Duty: Advanced Warfare* (SIGGRAPH 2014)
- Guillaume Abadie, *A Life of a Bokeh* (SIGGRAPH 2018)

The film grain in Lens FX uses a hash function adapted from *Hash without Sine* by Dave Hoskins (MIT License, notice in [LICENSE.md](LICENSE.md)).

Implementation by Pao Olea · Implementación de Pao Olea.

## License · Licencia

Use the tools in personal and commercial work and sell what you make. You can deliver a project that contains a tool to the client or venue that commissioned it. You can't share or resell the tools themselves. See [LICENSE.md](LICENSE.md).

Úsalas en trabajos personales y comerciales y vende lo que hagas. Puedes entregar un proyecto que contiene una herramienta al cliente o sala que lo encargó. No puedes compartir ni revender las herramientas. Ver [LICENSE.md](LICENSE.md).

© 2026 Pao Olea · [paoolea.com](https://paoolea.com) · [Patreon](https://www.patreon.com/pao_olea)
