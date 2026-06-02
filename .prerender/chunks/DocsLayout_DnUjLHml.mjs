import { A as AstroError, I as InvalidComponentArgs, m as maybeRenderHead, b as renderSlot, a as renderTemplate } from './prerender_ChOVxjoQ.mjs';
import 'piccolore';
import 'clsx';

function validateArgs(args) {
  if (args.length !== 3) return false;
  if (!args[0] || typeof args[0] !== "object") return false;
  return true;
}
function baseCreateComponent(cb, moduleId, propagation) {
  const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
  const fn = (...args) => {
    if (!validateArgs(args)) {
      throw new AstroError({
        ...InvalidComponentArgs,
        message: InvalidComponentArgs.message(name)
      });
    }
    return cb(...args);
  };
  Object.defineProperty(fn, "name", { value: name, writable: false });
  fn.isAstroComponentFactory = true;
  fn.moduleId = moduleId;
  fn.propagation = propagation;
  return fn;
}
function createComponentWithOptions(opts) {
  const cb = baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
  return cb;
}
function createComponent(arg1, moduleId, propagation) {
  if (typeof arg1 === "function") {
    return baseCreateComponent(arg1, moduleId, propagation);
  } else {
    return createComponentWithOptions(arg1);
  }
}

const $$DocsLayout = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="container"> <aside class="sidebar"> <h2>Manual</h2>  <nav> <a href="/">Inicio</a> <a href="/instalacion">Instalación</a> <a href="/layout">Layout</a> <a href="/componentes">Componentes</a> <a href="/paginas">Páginas</a> <a href="/estilos">Estilos</a> <a href="/despliegue">Despliegue</a> </nav> </aside> <main class="content"> ${renderSlot($$result, $$slots["default"])} </main> </div>`;
}, "/home/dso/Documentos/manual-web/proyecto-manual/src/layouts/DocsLayout.astro", void 0);

export { $$DocsLayout as $, createComponent as c };
