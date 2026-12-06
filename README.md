# PO Tools

**Native TouchDesigner tools by Pao Olea** — post-processing and creative workflow tools, lightweight and GPU-friendly, with bilingual UI (EN / ES).

**Herramientas nativas para TouchDesigner de Pao Olea**: post-procesamiento y flujo creativo, livianas y pensadas para GPU, con interfaz bilingüe (EN / ES).

---

## Tools · Herramientas

| Tool | What it does | Qué hace | Access |
|---|---|---|---|
| **PO Bar** | Icons in TouchDesigner's top bar: open, turn on/off and add PO tools | Iconos en la barra superior de TD: abrir, activar/desactivar y agregar herramientas PO | Free |
| **Lens FX** | Bloom, flares, vignette and grain | Bloom, destellos, viñeta y grano | Free |
| **Particles** | POP particles for your creatures | Partículas POP para tus criaturas | Free |
| **Palette** | Extract a color palette from an image (HEX, PNG, ASE, JSON) | Extrae la paleta de colores de una imagen (HEX, PNG, ASE, JSON) | Free |
| **DOF** | Depth of field with bokeh | Profundidad de campo con bokeh | Patreon |
| **Glass** | Glass refraction: shape, optics and depth | Refracción tipo vidrio: forma, óptica y profundidad | Patreon |
| **Movie** | Film look: grade, halation, lens and frame | Look de cine: color, halación, lente y formato | Patreon |
| **Shots** | Camera shots: cues, playback and curves | Planos de cámara: cues, reproducción y curvas | Patreon |

Patreon tools are not in this repository. They come in the PO Tools pack for Patreon members.
Las herramientas de Patreon no están en este repositorio: vienen en el pack PO Tools para mecenas de Patreon.

---

## Install (English)

1. Download **`PO_Tools.tox`** from this repository.
2. Drag it into the **root** of your TouchDesigner project (`/`).
3. The **PO Bar** appears in TouchDesigner's top bar (next to *New Layout*).
4. The **installer** opens by itself the first time (later: click the download icon on the PO Bar). It connects to this repository and lists the tools.
5. Go to the network where you want the tools, tick them and press **Install selected**. They are downloaded, checked (sha256), saved in your user palette folder (`Derivative/Palette/PO_Tools`) and added to that network.
6. Later, in any other network, press **+** on the PO Bar and click a tool to add it there.

**Patreon pack:** in the installer press **Install from file** and choose the `PO_Tools_Patreon_vX.zip` you downloaded from Patreon.

**Updates:** press **Check updates**. Tools with a new version show *Update*; press **Update all**.

**Using the PO Bar**
- Click an icon: open the tool's panel.
- Right-click: turn the tool on / off (green = on).
- Hover: short description of the tool.
- **+**: add a tool from your library to the network you are looking at.
- **Download icon**: open the installer (install / update tools).
- **Hub**: open all the tools in one window.

## Instalación (Español)

1. Descarga **`PO_Tools.tox`** desde este repositorio.
2. Arrástralo a la **raíz** de tu proyecto de TouchDesigner (`/`).
3. La **PO Bar** aparece en la barra superior de TouchDesigner (junto a *New Layout*).
4. El **instalador** se abre solo la primera vez (después: clic en el icono de descarga de la PO Bar). Se conecta a este repositorio y muestra las herramientas.
5. Ve a la red donde quieres las herramientas, márcalas y presiona **Install selected**. Se descargan, se verifican (sha256), se guardan en tu carpeta de paleta de usuario (`Derivative/Palette/PO_Tools`) y se agregan a esa red.
6. Después, en cualquier otra red, presiona **+** en la PO Bar y haz clic en una herramienta para agregarla ahí.

**Pack de Patreon:** en el instalador presiona **Install from file** y elige el `PO_Tools_Patreon_vX.zip` que bajaste de Patreon.

**Actualizaciones:** presiona **Check updates**. Las herramientas con versión nueva muestran *Update*; presiona **Update all**.

**Uso de la PO Bar**
- Clic en un icono: abre el panel de la herramienta.
- Clic derecho: activa / desactiva la herramienta (verde = activa).
- Pasar el mouse: descripción corta de la herramienta.
- **+**: agrega una herramienta de tu librería a la red que estás mirando.
- **Icono de descarga**: abre el instalador (instalar / actualizar).
- **Hub**: abre todas las herramientas en una sola ventana.

---

## Requirements · Requisitos

- TouchDesigner **2025.33230** or newer · o más nueva
- Tested on Windows · Probado en Windows

## Repository · Repositorio

```
PO_Tools.tox      base: PO Bar + Hub + Installer
manifest.json     list of tools, versions and sha256 (read by the installer)
tools/            free tools (.tox)
LICENSE.md        license / licencia
```

## Credits · Créditos

The DOF tool is based on ideas from:
- Jorge Jimenez, *Next Generation Post Processing in Call of Duty: Advanced Warfare* (SIGGRAPH 2014)
- Guillaume Abadie, *A Life of a Bokeh* (SIGGRAPH 2018)

Implementation by Pao Olea · Implementación de Pao Olea.

## License · Licencia

Free tools can be used in personal and commercial projects, but they cannot be redistributed. See [LICENSE.md](LICENSE.md).

Las herramientas gratuitas se pueden usar en proyectos personales y comerciales, pero no se pueden redistribuir. Ver [LICENSE.md](LICENSE.md).

© 2026 Pao Olea · [paoolea.com](https://paoolea.com)
