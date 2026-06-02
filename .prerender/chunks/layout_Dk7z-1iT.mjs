import { c as createComponent, $ as $$DocsLayout } from './DocsLayout_DnUjLHml.mjs';
import 'piccolore';
import { r as renderComponent, a as renderTemplate, m as maybeRenderHead } from './prerender_ChOVxjoQ.mjs';

const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Layout;
  return renderTemplate`${renderComponent($$result, "DocsLayout", $$DocsLayout, {}, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<h1>Layout</h1> <p>
Un layout es la estructura base de una pagina web. Permite organizar elementos principales como el menu, el contenido y el pie de pagina dentro de una misma plantilla.
</p> <p>
En este proyecto usamos un layout llamado DocsLayout que se reutiliza en todas las paginas. Esto permite mantener un diseno uniforme y consistente en todo el sitio web.
</p> <p>
Gracias al uso de layouts, no es necesario repetir el mismo codigo en cada pagina. Esto facilita el desarrollo, hace el codigo mas limpio y permite hacer cambios globales de manera rapida.
</p> <p>
Por ejemplo, si se modifica el menu o los estilos en el layout, estos cambios se reflejan automaticamente en todas las paginas que lo utilizan.
</p> <h2>Como funciona en Astro</h2> <p>
En Astro, un layout es un archivo .astro que contiene la estructura general. Dentro de este archivo se usa la etiqueta slot para mostrar el contenido de cada pagina.
</p> <pre><code>&lt;slot /&gt;</code></pre> <h2>Para que sirve?</h2> <ul> <li>Reutilizar estructura en varias paginas</li> <li>Organizar mejor el diseno del sitio</li> <li>Ahorrar tiempo en el desarrollo</li> <li>Mantener consistencia visual</li> </ul> ` })}`;
}, "/home/dso/Documentos/manual-web/proyecto-manual/src/pages/layout.astro", void 0);

const $$file = "/home/dso/Documentos/manual-web/proyecto-manual/src/pages/layout.astro";
const $$url = "/manual-tecnico/layout";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Layout,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
