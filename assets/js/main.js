// Menú móvil
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

navToggle.addEventListener("click", () => {
  const abierto = navMenu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(abierto));
  navToggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
});

// Cierra el menú al elegir una sección
navMenu.querySelectorAll("a").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menú");
  });
});

// Botón para volver arriba: aparece después de bajar 400px
const toTop = document.getElementById("to-top");
const header = document.querySelector(".site-header");

const alHacerScroll = () => {
  const bajo = window.scrollY > 400;
  toTop.classList.toggle("is-visible", bajo);
  header.classList.toggle("is-scrolled", window.scrollY > 10);
};
window.addEventListener("scroll", alHacerScroll, { passive: true });
alHacerScroll();

// Tarjetas de proyectos
const crear = (etiqueta, clase, texto) => {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  if (texto) el.textContent = texto;
  return el;
};

const lista = document.getElementById("lista-proyectos");
if (lista && typeof PROYECTOS !== "undefined") {
  PROYECTOS.forEach((p) => {
    const card = crear("article", "project");

    if (p.imagen) {
      const img = crear("img", "project__img");
      img.src = p.imagen;
      img.alt = `Captura de ${p.titulo}`;
      img.loading = "lazy";
      card.appendChild(img);
    } else {
      card.appendChild(crear("div", "project__img project__img--empty", p.titulo));
    }

    const cuerpo = crear("div", "project__body");
    cuerpo.appendChild(crear("h3", "project__title", p.titulo));
    cuerpo.appendChild(crear("p", "project__desc", p.descripcion));

    const tags = crear("ul", "chips chips--small");
    p.tecnologias.forEach((t) => tags.appendChild(crear("li", "", t)));
    cuerpo.appendChild(tags);

    if (p.repositorio) {
      const enlace = crear("a", "project__link", "Ver código");
      enlace.href = p.repositorio;
      enlace.target = "_blank";
      enlace.rel = "noopener";
      cuerpo.appendChild(enlace);
    }

    card.appendChild(cuerpo);
    lista.appendChild(card);
  });
}

// Formulario de contacto: envía sin salir de la página
const form = document.getElementById("form-contacto");
const estado = document.getElementById("form-estado");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const boton = form.querySelector("button[type=submit]");
  boton.disabled = true;
  estado.textContent = "Enviando…";

  try {
    const respuesta = await fetch(form.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
    });
    const datos = await respuesta.json();
    if (respuesta.ok && datos.success) {
      estado.textContent = "¡Gracias! Tu mensaje llegó y te responderé pronto.";
      form.reset();
    } else {
      estado.textContent = "No se pudo enviar. Escríbeme directo por correo.";
    }
  } catch {
    estado.textContent = "No se pudo enviar. Escríbeme directo por correo.";
  } finally {
    boton.disabled = false;
  }
});

// Año del pie de página
document.getElementById("anio").textContent = new Date().getFullYear();
