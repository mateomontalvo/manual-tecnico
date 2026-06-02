import { c as createComponent, $ as $$DocsLayout } from './DocsLayout_DnUjLHml.mjs';
import 'piccolore';
import { r as renderComponent, a as renderTemplate, m as maybeRenderHead } from './prerender_ChOVxjoQ.mjs';

const $$Instalacion = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Instalacion;
  return renderTemplate`${renderComponent($$result, "DocsLayout", $$DocsLayout, {}, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<h1>instalacion</h1> <p>
Para instalar el proyecto, es necesario tener Node.js y npm instalados en el sistema. Estas son herramientas esenciales para gestionar las dependencias y ejecutar el servidor de desarrollo.
</p> <h2>Requisitos previos</h2> <ul> <li>Sistema operativo Linux</li> <li>Terminal (bash)</li> <li>Editor de código como Visual Studio Code</li> </ul> <h2>Que es Node.js?</h2> <p>
Node.js es un entorno de ejecución que permite ejecutar JavaScript fuera del navegador.
    En este proyecto se utiliza para instalar dependencias, ejecutar el servidor de desarrollo y construir el sitio web.
</p> <h2>Que es npm?</h2> <p>
npm (Node Package Manager) es el gestor de paquetes que permite instalar librerias y herramientas necesarias para el proyecto.
</p> <h2>Pasos de instalación</h2> <ol> <li>
Verificar si Node.js está instalado:
<pre><code>node -v</code></pre> </li> <li>
Instalar Node.js en caso de no tenerlo:
<pre><code>sudo apt update
sudo apt install nodejs npm</code></pre> </li> <li>
Crear un proyecto Astro:
<pre><code>npm create astro@latest</code></pre> </li> <li>
Instalar dependencias:
<pre><code>npm install</code></pre> </li> <li>
Ejecutar el servidor de desarrollo:
<pre><code>npm run dev</code></pre> </li> </ol> <h2>Que hace cada comando?</h2> <ul> <li><strong>node -v:</strong> muestra la versión de Node instalada</li> <li><strong>npm install:</strong> instala las dependencias del proyecto</li> <li><strong>npm run dev:</strong> ejecuta el servidor local</li> </ul> <h2>Resultado</h2> <p>
Al ejecutar el servidor, el proyecto se puede visualizar en el navegador en la dirección:
</p> <pre><code>http://localhost:4321</code></pre> <p>
Esto permite ver los cambios en tiempo real durante el desarrollo.
</p> ` })}`;
}, "/home/dso/Documentos/manual-web/proyecto-manual/src/pages/instalacion.astro", void 0);

const $$file = "/home/dso/Documentos/manual-web/proyecto-manual/src/pages/instalacion.astro";
const $$url = "/manual-tecnico/instalacion";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Instalacion,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
