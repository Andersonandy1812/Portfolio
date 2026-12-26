# Portafolio de Anderson Rosario

Página personal con mi perfil, habilidades, trayectoria, proyectos y un formulario de contacto. Es HTML, CSS y JavaScript sin dependencias, publicada con GitHub Pages.

## Estructura

```
index.html                 La página (todas las secciones)
assets/
  css/styles.css           Estilos
  js/projects.js           Lista de proyectos que se muestran
  js/main.js               Menú móvil, botón "volver arriba", tarjetas y formulario
  img/                     Foto, fondo y capturas de proyectos
  cv/                      Currículum en español e inglés
```

## Agregar un proyecto

Abre `assets/js/projects.js` y copia uno de los bloques. Cambia el título, la descripción, las tecnologías y el enlace al repositorio. Si tienes una captura, guárdala en `assets/img/proyectos/` y pon su ruta en `imagen`.

## Ver la página en tu computadora

Abre `index.html` en el navegador, o sirve la carpeta con:

```
npx serve .
```

## Formulario de contacto

Usa [Web3Forms](https://web3forms.com). La `access_key` del formulario es pública por diseño: solo sirve para enviar mensajes a tu correo.
