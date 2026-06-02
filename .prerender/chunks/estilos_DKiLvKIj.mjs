import { c as createComponent, $ as $$DocsLayout } from './DocsLayout_DnUjLHml.mjs';
import 'piccolore';
import { r as renderComponent, a as renderTemplate, m as maybeRenderHead } from './prerender_ChOVxjoQ.mjs';

const $$Estilos = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "DocsLayout", $$DocsLayout, {}, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<h1>Estilos CSS</h1> <p>
Los estilos CSS permiten mejorar la apariencia de una pagina web.
</p> <p>
En este proyecto usamos un archivo global.css para aplicar colores, diseno y estructura.
</p> <p>
CSS controla aspectos como el color, tamano, posicion y diseno responsive.
</p> <h2>Para que sirven?</h2> <ul> <li>Mejorar el diseno</li> <li>Adaptar la web a celulares</li> <li>Organizar la apariencia</li> </ul> ` })}`;
}, "/home/dso/Documentos/manual-web/proyecto-manual/src/pages/estilos.astro", void 0);

const $$file = "/home/dso/Documentos/manual-web/proyecto-manual/src/pages/estilos.astro";
const $$url = "/manual-tecnico/estilos";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Estilos,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
