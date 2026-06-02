import { c as createComponent, $ as $$DocsLayout } from './DocsLayout_DnUjLHml.mjs';
import 'piccolore';
import { r as renderComponent, a as renderTemplate, m as maybeRenderHead } from './prerender_ChOVxjoQ.mjs';

const $$Componentes = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Componentes;
  return renderTemplate`${renderComponent($$result, "DocsLayout", $$DocsLayout, {}, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<h1>Componentes</h1> <p>
Los componentes son partes reutilizables de la interfaz. Permiten dividir una aplicacion en bloques pequenos que se pueden usar varias veces en diferentes partes del sitio web.
</p> <p>
Cada componente representa una parte especifica, como un boton, un menu, una tarjeta o una barra lateral.
</p> <p>
El uso de componentes ayuda a mantener el codigo organizado, facil de entender y mas sencillo de mantener.
</p> <h2>Como funcionan en Astro</h2> <p>
En Astro, los componentes se crean como archivos .astro y luego se importan en paginas o layouts para ser utilizados como si fueran etiquetas HTML.
</p> <h2>Ejemplo en este proyecto</h2> <p>
En este proyecto utilizamos un componente llamado Sidebar, que contiene el menu de navegacion. Este componente se reutiliza en todas las paginas mediante el layout.
</p> <div class="code-block"> <span class="command">&lt;Sidebar /&gt;</span> </div> <h2>Ventajas</h2> <ul> <li>Reutilizacion de codigo</li> <li>Mejor organizacion del proyecto</li> <li>Facil mantenimiento</li> <li>Separacion de responsabilidades</li> </ul> ` })}`;
}, "/home/dso/Documentos/manual-web/proyecto-manual/src/pages/componentes.astro", void 0);

const $$file = "/home/dso/Documentos/manual-web/proyecto-manual/src/pages/componentes.astro";
const $$url = "/manual-tecnico/componentes";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Componentes,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
