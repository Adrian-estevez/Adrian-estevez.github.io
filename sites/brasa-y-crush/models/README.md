# Modelo 3D

Coloca aquí tu modelo como **`burger.glb`** → `public/models/burger.glb`.
La sección del scroll lo detecta sola y muestra el visor 3D (despiece real).

Estructura recomendada (un objeto separado por ingrediente, en la raíz de la escena):

    01_pan_inferior   02_carne_1   03_queso   04_carne_2   05_bacon   06_cebolla
    07_salsa   08_pepinillos   09_pan_superior

- El orden en pantalla se calcula por altura (eje Y); el nombre solo decide la etiqueta (ver `src/model.config.js`).
- Origen de cada pieza donde quieras; se rota/inclina sobre su propio centro.
- Materiales PBR (baseColor/roughness/normal), texturas ≤ 2048 px, peso total < 15 MB (Draco/meshopt OK).
- Si el .glb viene en una sola malla se corta por altura: funciona, pero es aproximado (queda hueco por dentro).
