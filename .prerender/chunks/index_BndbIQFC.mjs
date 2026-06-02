import { c as createComponent, $ as $$DocsLayout } from './DocsLayout_DnUjLHml.mjs';
import 'piccolore';
import { r as renderComponent, a as renderTemplate, m as maybeRenderHead } from './prerender_ChOVxjoQ.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<meta charset="UTF-8"><title>  Manual Técnico</title>${renderComponent($$result, "DocsLayout", $$DocsLayout, {}, { "default": ($$result2) => renderTemplate`${maybeRenderHead()}<h1>Manual tecnico</h1><p>bienvenido al manual tecnico de samuel mateo montalvo</p><h2>Contenido del manual</h2>` })}`;
}, "/home/dso/Documentos/manual-web/proyecto-manual/src/pages/index.astro", void 0);

const $$file = "/home/dso/Documentos/manual-web/proyecto-manual/src/pages/index.astro";
const $$url = "/manual-tecnico";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
