# PO Tools

**Native TouchDesigner tools by Pao Olea** — post-processing and creative workflow tools, lightweight and GPU-friendly, with bilingual UI (EN / ES).

**Herramientas nativas para TouchDesigner de Pao Olea**: post-procesamiento y flujo creativo, livianas y pensadas para GPU, con interfaz bilingüe (EN / ES).

<p align="center">
  <a href="https://github.com/paoolea/PO-TOOLS/raw/main/PO_Tools.tox"><img src="https://img.shields.io/badge/%E2%AC%87%20Download-PO__Tools.tox-B3E0A3?style=for-the-badge&labelColor=0E0E0E" alt="Download PO_Tools.tox" height="44"></a>
</p>

<p align="center"><b><a href="https://github.com/paoolea/PO-TOOLS/raw/main/PO_Tools.tox">Download PO_Tools.tox</a></b> · drag it into the root (<code>/</code>) of your TouchDesigner project<br>arrástralo a la raíz (<code>/</code>) de tu proyecto de TouchDesigner</p>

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

Patreon tools are not in this repository: Patreon members install them from the installer with **Sign in with Patreon**.
Las herramientas de Patreon no están en este repositorio: los mecenas las instalan desde el instalador con **Sign in with Patreon**.

---

## Install (English)

1. Download **[`PO_Tools.tox`](https://github.com/paoolea/PO-TOOLS/raw/main/PO_Tools.tox)** (click, it downloads directly).
2. Drag it into the **root** of your TouchDesigner project (`/`).
3. The **PO Bar** appears in TouchDesigner's top bar (next to *New Layout*).
4. The **installer** opens by itself the first time. Later, open it with the **download icon** on the PO Bar, or with **Open installer** on the `/PO_Tools` parameters.
5. Tick the tools you want and press **Install selected**. They are downloaded, checked (sha256) and saved in your user palette folder (`Derivative/Palette/PO_Tools`), so they are ready in all your projects. Nothing is added to your network yet.
6. In any network, press **+** on the PO Bar and click a tool to add it there.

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
