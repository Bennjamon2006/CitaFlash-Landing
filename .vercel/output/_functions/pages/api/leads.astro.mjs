import { z } from 'zod';
import { getApps, initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
export { renderers } from '../../renderers.mjs';

const leadSchema = z.object({
  email: z.string().email()
});
function getDb() {
  const app = getApps()[0] || initializeApp({
    credential: cert({
      projectId: undefined                                   ,
      clientEmail: undefined                                     ,
      privateKey: undefined                                    ?.replace(/\\n/g, "\n")
    })
  });
  return getFirestore(app);
}
const POST = async ({ request, redirect }) => {
  try {
    const contentType = request.headers.get("content-type") ?? "";
    let payload = {};
    if (contentType.includes("application/json")) {
      payload = await request.json();
    } else {
      const form = await request.formData();
      payload = { email: String(form.get("email") ?? "") };
    }
    const parsed = leadSchema.safeParse(payload);
    if (!parsed.success) {
      return new Response(
        JSON.stringify({ ok: false, error: "Email inválido" }),
        {
          status: 400,
          headers: { "content-type": "application/json" }
        }
      );
    }
    const db = getDb();
    const doc = db.collection("leads").doc();
    await doc.set({
      id: doc.id,
      email: parsed.data.email,
      source: "landing-citas-astro",
      createdAtISO: (/* @__PURE__ */ new Date()).toISOString()
    });
    if (contentType.includes("application/json")) {
      return new Response(JSON.stringify({ ok: true, id: doc.id }), {
        status: 201,
        headers: { "content-type": "application/json" }
      });
    }
    return redirect("/?lead=ok", 303);
  } catch (error) {
    console.error("Error creating lead:", error);
    return new Response(
      JSON.stringify({ ok: false, error: "No se pudo guardar el lead" }),
      {
        status: 500,
        headers: { "content-type": "application/json" }
      }
    );
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
