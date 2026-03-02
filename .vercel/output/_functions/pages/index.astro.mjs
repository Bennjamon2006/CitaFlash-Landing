import { e as createComponent, g as addAttribute, k as renderHead, l as renderSlot, r as renderTemplate, h as createAstro, n as renderComponent, m as maybeRenderHead } from '../chunks/astro/server_BlPKgtvV.mjs';
import 'piccolore';
import 'clsx';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  return renderTemplate`<html lang="es"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="icon" href="/favicon.ico"><meta name="generator"${addAttribute(Astro2.generator, "content")}><meta name="description" content="Landing para SaaS de recordatorios automáticos de citas por WhatsApp para PyMEs."><title>CitaFlash | Recordatorios por WhatsApp para PyMEs</title>${renderHead()}</head> <body> ${renderSlot($$result, $$slots["default"])} </body></html>`;
}, "/home/benja-dev/.openclaw/workspace/landing-citas-astro/src/layouts/Layout.astro", void 0);

const $$Index = createComponent(($$result, $$props, $$slots) => {
  const features = [
    {
      title: "Confirmaciones autom\xE1ticas",
      text: "Env\xEDa recordatorios 24h y 2h antes por WhatsApp para reducir no-show."
    },
    {
      title: "Agenda en tiempo real",
      text: "Visualiza citas confirmadas, pendientes y reagendadas en un solo panel."
    },
    {
      title: "Plantillas por rubro",
      text: "Mensajes listos para est\xE9tica, dental, barber\xEDa y m\xE1s."
    }
  ];
  const steps = [
    "Conecta tu WhatsApp y define horario de negocio",
    "Sube o crea tus citas desde el panel",
    "CitaFlash env\xEDa recordatorios y marca respuestas autom\xE1ticamente"
  ];
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "data-astro-cid-j7pv25f6": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<header class="nav" data-astro-cid-j7pv25f6> <div class="container nav-inner" data-astro-cid-j7pv25f6> <a href="#" class="brand" data-astro-cid-j7pv25f6>⚡ CitaFlash</a> <nav data-astro-cid-j7pv25f6> <a href="#beneficios" data-astro-cid-j7pv25f6>Beneficios</a> <a href="#como-funciona" data-astro-cid-j7pv25f6>Cómo funciona</a> <a href="#precio" data-astro-cid-j7pv25f6>Precio</a> </nav> <a class="btn btn-small" href="#precio" data-astro-cid-j7pv25f6>Probar gratis</a> </div> </header> <main data-astro-cid-j7pv25f6> <section class="hero container" data-astro-cid-j7pv25f6> <span class="pill" data-astro-cid-j7pv25f6>MVP para PyMEs con agenda de citas</span> <h1 data-astro-cid-j7pv25f6>Reduce inasistencias con recordatorios automáticos por WhatsApp.</h1> <p data-astro-cid-j7pv25f6>
Automatiza confirmaciones, ahorra tiempo operativo y mantén tu agenda llena
        sin escribir mensaje por mensaje.
</p> <div class="cta-row" data-astro-cid-j7pv25f6> <a class="btn" href="#precio" data-astro-cid-j7pv25f6>Comenzar prueba 7 días</a> <a class="btn btn-ghost" href="#como-funciona" data-astro-cid-j7pv25f6>Ver cómo funciona</a> </div> <div class="stats" data-astro-cid-j7pv25f6> <article data-astro-cid-j7pv25f6><strong data-astro-cid-j7pv25f6>-30%</strong><span data-astro-cid-j7pv25f6>No-show estimado</span></article> <article data-astro-cid-j7pv25f6><strong data-astro-cid-j7pv25f6>15 min</strong><span data-astro-cid-j7pv25f6>Onboarding promedio</span></article> <article data-astro-cid-j7pv25f6><strong data-astro-cid-j7pv25f6>24/7</strong><span data-astro-cid-j7pv25f6>Confirmación automática</span></article> </div> </section> <section id="beneficios" class="container cards" data-astro-cid-j7pv25f6> ${features.map((f) => renderTemplate`<article class="card" data-astro-cid-j7pv25f6> <h3 data-astro-cid-j7pv25f6>${f.title}</h3> <p data-astro-cid-j7pv25f6>${f.text}</p> </article>`)} </section> <section id="como-funciona" class="container how" data-astro-cid-j7pv25f6> <div class="how-head" data-astro-cid-j7pv25f6> <span class="mini-pill" data-astro-cid-j7pv25f6>Flujo en 3 pasos</span> <h2 data-astro-cid-j7pv25f6>Cómo funciona</h2> <p data-astro-cid-j7pv25f6>Configuración rápida para empezar a recuperar citas en el mismo día.</p> </div> <ol class="steps-grid" data-astro-cid-j7pv25f6> ${steps.map((step, i) => renderTemplate`<li data-astro-cid-j7pv25f6> <span class="step-num" data-astro-cid-j7pv25f6>0${i + 1}</span> <p data-astro-cid-j7pv25f6>${step}</p> </li>`)} </ol> </section> <section id="precio" class="container pricing" data-astro-cid-j7pv25f6> <article data-astro-cid-j7pv25f6> <h2 data-astro-cid-j7pv25f6>Plan Beta</h2> <p class="price" data-astro-cid-j7pv25f6>CLP $24.990<span data-astro-cid-j7pv25f6>/mes</span></p> <ul data-astro-cid-j7pv25f6> <li data-astro-cid-j7pv25f6>Recordatorios por WhatsApp</li> <li data-astro-cid-j7pv25f6>Confirmación y reagendado básico</li> <li data-astro-cid-j7pv25f6>Dashboard de estado de citas</li> <li data-astro-cid-j7pv25f6>Soporte por chat</li> </ul> <a class="btn" href="#" data-astro-cid-j7pv25f6>Quiero ser cliente piloto</a> </article> </section> <section id="interes" class="container lead" data-astro-cid-j7pv25f6> <article class="lead-card" data-astro-cid-j7pv25f6> <div data-astro-cid-j7pv25f6> <span class="mini-pill" data-astro-cid-j7pv25f6>¿Te interesa?</span> <h2 data-astro-cid-j7pv25f6>Déjanos tu correo y te contactamos</h2> <p data-astro-cid-j7pv25f6>
Te mostramos una demo, resolvemos dudas y te ayudamos a activar tu
            cuenta en minutos.
</p> </div> <form class="lead-form" method="post" action="/api/leads" data-astro-cid-j7pv25f6> <label for="email" data-astro-cid-j7pv25f6>Correo</label> <div class="lead-row" data-astro-cid-j7pv25f6> <input id="email" name="email" type="email" placeholder="tunegocio@email.com" required data-astro-cid-j7pv25f6> <button class="btn" type="submit" data-astro-cid-j7pv25f6>Quiero información</button> </div> </form> </article> </section> </main> <footer class="site-footer" data-astro-cid-j7pv25f6> <div class="container footer-inner" data-astro-cid-j7pv25f6> <p data-astro-cid-j7pv25f6>© ${(/* @__PURE__ */ new Date()).getFullYear()} CitaFlash · Hecho para PyMEs con agenda.</p> <a href="#" data-astro-cid-j7pv25f6>contacto@citaflash.cl</a> </div> </footer> ` })} `;
}, "/home/benja-dev/.openclaw/workspace/landing-citas-astro/src/pages/index.astro", void 0);

const $$file = "/home/benja-dev/.openclaw/workspace/landing-citas-astro/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
