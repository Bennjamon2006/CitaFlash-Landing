import type { APIRoute } from 'astro';
import { z } from 'zod';
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const leadSchema = z.object({
  email: z.string().email(),
});

function getDb() {
  const app =
    getApps()[0] ||
    initializeApp({
      credential: cert({
        projectId: import.meta.env.FIREBASE_PROJECT_ID,
        clientEmail: import.meta.env.FIREBASE_CLIENT_EMAIL,
        privateKey: import.meta.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      }),
    });

  return getFirestore(app);
}

export const POST: APIRoute = async ({ request, redirect }) => {
  try {
    const contentType = request.headers.get('content-type') ?? '';

    let payload: { email?: string } = {};

    if (contentType.includes('application/json')) {
      payload = await request.json();
    } else {
      const form = await request.formData();
      payload = { email: String(form.get('email') ?? '') };
    }

    const parsed = leadSchema.safeParse(payload);

    if (!parsed.success) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Email inválido' }),
        {
          status: 400,
          headers: { 'content-type': 'application/json' },
        },
      );
    }

    const db = getDb();
    const doc = db.collection('leads').doc();

    await doc.set({
      id: doc.id,
      email: parsed.data.email,
      source: 'landing-citas-astro',
      createdAtISO: new Date().toISOString(),
    });

    if (contentType.includes('application/json')) {
      return new Response(JSON.stringify({ ok: true, id: doc.id }), {
        status: 201,
        headers: { 'content-type': 'application/json' },
      });
    }

    return redirect('/?lead=ok', 303);
  } catch (error) {
    console.error('Error creating lead:', error);
    return new Response(
      JSON.stringify({ ok: false, error: 'No se pudo guardar el lead' }),
      {
        status: 500,
        headers: { 'content-type': 'application/json' },
      },
    );
  }
};
