import { c as createComponent, $ as $$DocsLayout } from './DocsLayout_DnUjLHml.mjs';
import 'piccolore';
import { r as renderComponent, a as renderTemplate, m as maybeRenderHead } from './prerender_ChOVxjoQ.mjs';

const $$Paginas = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Paginas;
  return renderTemplate`${renderComponent($$result, "DocsLayout", $$DocsLayout, {}, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<h1>paginas</h1> <p>
En Astro, cada archivo dentro de la carpeta pages se convierte automaticamente en una pagina web.
</p> <p>
Por ejemplo, el archivo paginas.astro se muestra en la ruta /paginas en el navegador.
</p> <p>
Esto permite crear sitios web multipagina de forma sencilla.
</p> <h2>Para que sirven?</h2> <ul> <li>Organizar el contenido</li> <li>Crear navegacion entre secciones</li> <li>Dividir el sitio en partes</li> </ul> ` })}`;
}, "/home/dso/Documentos/manual-web/proyecto-manual/src/pages/paginas.astro", void 0);

const $$file = "/home/dso/Documentos/manual-web/proyecto-manual/src/pages/paginas.astro";
const $$url = "/manual-tecnico/paginas";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Paginas,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
