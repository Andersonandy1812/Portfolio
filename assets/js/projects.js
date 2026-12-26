// Lista de proyectos que se muestran en la sección "Proyectos".
// Para agregar uno nuevo, copia un bloque y cambia sus datos.
// "imagen" es opcional: si no hay captura, la tarjeta se muestra sin ella.
const PROYECTOS = [
  {
    titulo: "EMarket",
    descripcion:
      "Tienda en línea hecha en ASP.NET MVC (.NET 6) con arquitectura Onion. Permite agregar, editar y eliminar productos. Fue uno de los proyectos que más me retó, porque tuve que estudiar la arquitectura a fondo.",
    tecnologias: ["C#", ".NET 6", "ASP.NET MVC", "Bootstrap 5", "SQL Server"],
    imagen: "assets/img/proyectos/emarket.png",
    repositorio: "https://github.com/Andersonandy1812/EMarket",
  },
  {
    titulo: "Pokedex",
    descripcion:
      "CRUD con arquitectura de tres capas para registrar regiones y pokémon, y editarlos o borrarlos.",
    tecnologias: ["C#", "ASP.NET MVC", "SQL Server"],
    repositorio: "https://github.com/Andersonandy1812/Pokedex-C-",
  },
  {
    titulo: "Muro interactivo",
    descripcion:
      "Muro con registro e inicio de sesión. Cada usuario entra a su perfil y publica comentarios que se guardan en una API.",
    tecnologias: ["React", "JavaScript", "CSS", "HTML"],
    imagen: "assets/img/proyectos/muro-interactivo.png",
    repositorio: "https://github.com/Andersonandy1812/Muro-interactivo",
  },
  {
    titulo: "Agenda de contactos",
    descripcion:
      "CRUD para crear, guardar, editar y eliminar contactos en una agenda.",
    tecnologias: ["React", "JavaScript", "CSS"],
    imagen: "assets/img/proyectos/agenda.png",
    repositorio: "https://github.com/Andersonandy1812/Agenda_React",
  },
];
