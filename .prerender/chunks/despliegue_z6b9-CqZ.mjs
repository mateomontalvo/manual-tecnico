import { c as createComponent, $ as $$DocsLayout } from './DocsLayout_DnUjLHml.mjs';
import 'piccolore';
import { r as renderComponent, a as renderTemplate, m as maybeRenderHead } from './prerender_ChOVxjoQ.mjs';

const $$Despliegue = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "DocsLayout", $$DocsLayout, {}, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<h1>Despliegue del proyecto</h1> <p>
En esta sección se explica cómo se realizó el despliegue del proyecto usando GitHub Pages.
</p> <h2>1. Configuración en package.json</h2> <p>
Se agregaron scripts personalizados para ejecutar y desplegar el proyecto:
</p> <pre>
  </pre> <p>
El comando <strong>deploy</strong> permite construir y publicar el sitio automáticamente.
</p> <h2>2. Configuración en astro.config.mjs</h2> <p>
Se definieron la URL del sitio y la base del repositorio:
</p> <pre>export default defineConfig(${/*site: "https://tu-usuario.github.io",
    base: "/nombre-del-repositorio"
  });*/
  renderTemplate`<ul>
    <li><strong>site:</strong> URL del usuario en GitHub</li>
    <li><strong>base:</strong> nombre del repositorio</li>
  </ul>

  <h2>3. Despliegue desde la terminal</h2>

  <p>
    Para publicar el proyecto se ejecutó el siguiente comando:
  </p>

  <pre>npm run deploy</pre>

  <p>
    Este comando construye el proyecto y lo sube a GitHub Pages.
  </p>

  <h2>4. Resultado final</h2>

  <p>
    El sitio queda disponible en:
  </p>` < pre}</pre>` })}`;
}, "/home/dso/Documentos/manual-web/proyecto-manual/src/pages/despliegue.astro", void 0);

const $$file = "/home/dso/Documentos/manual-web/proyecto-manual/src/pages/despliegue.astro";
const $$url = "/manual-tecnico/despliegue";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Despliegue,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
