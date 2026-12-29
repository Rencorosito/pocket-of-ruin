# Pocket of Ruin

Juego incremental roguelike de billar en 3D, en español, inglés y portugués de Brasil. Tienes 7 tiros para llegar a la meta de cada mesa, y la tercera mesa de cada plazo es un duelo a 8 bolas contra un jefe.

## Cómo jugarlo en tu computador

El juego carga archivos de sus carpetas, así que necesita un servidor local. Con Python instalado, abre una terminal en esta carpeta y escribe:

```
python -m http.server 8000
```

Después entra en `http://localhost:8000`. Necesita internet, porque three.js y las letras se cargan de la web.

## Qué hay en cada carpeta

| Carpeta | Contenido |
| --- | --- |
| `index.html` | El juego: reglas, mesa, interfaz y estilos |
| `lobby/` | El bar del inicio y el Cantinero |
| `cuartos/` | El cuarto de cada jefe |
| `jefes/` | El cuerpo, la animación y los diálogos de cada jefe |
| `a/` | Imágenes, música y sonidos |
| `idioma.js`, `idiomas.js` | El selector de idioma y el diccionario (español, inglés, portugués) |
| Otros `.js` y `.css` | Partes de la mesa, la tienda, el Cajero, la rockola y las animaciones |

## Jefes

El Relojero, La Viuda, El Árbitro, El Cobrador, La Banquera y El Ocho.
