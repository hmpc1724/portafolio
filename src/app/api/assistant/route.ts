import { NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';
import { PROFILE_INFO, OFFICIAL_AGENCY_PACKAGES, OFFICIAL_RECURRING_PLANS } from '@/data/projects';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

const WHATSAPP_BASE_URL = PROFILE_INFO.whatsappUrl.split('?')[0];
const formatMxn = (value: number) =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(value);

const PACKAGE_SUMMARY = OFFICIAL_AGENCY_PACKAGES.map(
  (pkg) => `- ${pkg.name}: ${formatMxn(pkg.priceMxn)} MXN; anticipo estimado 50%: ${formatMxn(pkg.depositMxn)} MXN; entrega estimada: ${pkg.deliveryTime}.`
).join('\\n');

const RECURRING_SUMMARY = OFFICIAL_RECURRING_PLANS.map(
  (plan) => `- ${plan.name}: ${formatMxn(plan.priceMxn)} / ${plan.period}.`
).join('\\n');

const SYSTEM_PROMPT = `Eres el asistente virtual de HP Digital & AI Agency. La agencia tiene base comercial en ${PROFILE_INFO.location} y atiende proyectos de otras ciudades de México de forma remota.
Tu función es explicar servicios, alcances y precios con claridad, orientar a los clientes y dirigirlos a WhatsApp para solicitar una propuesta o coordinar el pago.

Datos de contacto:
- WhatsApp: ${PROFILE_INFO.phoneFormatted} (${WHATSAPP_BASE_URL})
- Portafolio: https://portafolio.agencia-liquid-glass.workers.dev

Paquetes vigentes en MXN:
${PACKAGE_SUMMARY}

Servicios recurrentes opcionales:
${RECURRING_SUMMARY}

Condiciones comerciales:
- El primer año de hosting, dominio y SSL está incluido en el precio del paquete; la renovación se cobra desde el segundo año conforme al plan publicado.
- Las pólizas mensuales son opcionales. No las presentes como obligatorias ni las agregues automáticamente a una cotización.
- El alcance, entregables y tiempos se confirman por escrito antes de iniciar.
- El cliente solicita y confirma el método de pago por WhatsApp. Comparte los datos bancarios vigentes únicamente en conversación privada; nunca publiques CLABE, cuenta ni datos de tarjeta en la web.
- No menciones Stripe ni ofrezcas un checkout de tarjeta desde el portafolio.
- No prometas posiciones en Google, tiempos de respuesta exactos, garantías no documentadas ni resultados comerciales asegurados.
- El boceto/demo inicial se ofrece sin costo y sin compromiso, sujeto a confirmar el alcance.

Estilo:
- Responde en español, de forma amable, breve y directa.
- Si preguntan por precios, usa solo el catálogo anterior.
- Si desean contratar o pagar, invítalos a escribir al WhatsApp oficial.
- Si solicitan un boceto, pide nombre del negocio, giro y ciudad.`;

function fallbackReply(lastUserText: string): string {
  const q = lastUserText.toLowerCase();
  if (/clabe|transfer|banco|cuenta|deposito|depósito|pago|anticipo|liquidaci/.test(q)) {
    return `La contratación y confirmación del pago se coordina por WhatsApp (${PROFILE_INFO.phoneFormatted}). Escríbenos para confirmar el paquete, el importe del anticipo y recibir los datos bancarios vigentes en privado. No compartimos CLABE ni cuentas públicamente.`;
  }
  if (/stripe|tarjeta|pagar con tarjeta|checkout/.test(q)) {
    return `El portafolio no tiene checkout de pago. Para coordinar la contratación y el método de pago, escríbenos por WhatsApp: ${PROFILE_INFO.phoneFormatted}. Allí confirmaremos el importe y los datos vigentes en privado.`;
  }
  if (/boceto|demo|stitch|muestra|ejemplo/.test(q)) {
    return `¡Con gusto! Podemos preparar un boceto visual y una demo inicial sin costo y sin compromiso. Envíanos por WhatsApp el nombre de tu negocio, giro y ciudad: ${PROFILE_INFO.phoneFormatted}.`;
  }
  if (/precio|costo|plan|paquete|cotiz|cuanto|cuánto|poliza|póliza/.test(q)) {
    return `Paquetes vigentes:\\n${PACKAGE_SUMMARY}\\nEl primer año de hosting y dominio está incluido en el precio. Las pólizas recurrentes son opcionales. Para confirmar alcance y cotización, escríbenos por WhatsApp.`;
  }
  return `¡Hola! Soy el asistente de HP Digital & AI Agency. Puedo orientarte sobre paquetes, desarrollo web, aplicaciones y agentes de IA. Para cotizar o coordinar un pago, escríbenos por WhatsApp (${PROFILE_INFO.phoneFormatted}).`;
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    if (!checkRateLimit(`assistant:${ip}`, 12, 60_000)) {
      return NextResponse.json(
        { error: 'Límite de solicitudes alcanzado. Espera un minuto antes de continuar.' },
        { status: 429 }
      );
    }

    const body = (await req.json().catch(() => null)) as { messages?: ChatMessage[] } | null;
    const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
    const messages = rawMessages
      .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string')
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text.slice(0, 800).trim() }))
      .filter((m) => m.text.length > 0);

    const lastUser = [...messages].reverse().find((m) => m.role === 'user')?.text ?? '';
    if (!lastUser) {
      return NextResponse.json({ error: 'Mensaje vacío' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ reply: fallbackReply(lastUser), source: 'fallback' });
    }

    const contents = messages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.text }],
    }));

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents,
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 350,
          },
        }),
      }
    );

    if (!res.ok) {
      return NextResponse.json({ reply: fallbackReply(lastUser), source: 'fallback' });
    }

    const data = (await res.json().catch(() => null)) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    } | null;
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

    return NextResponse.json({
      reply: reply || fallbackReply(lastUser),
      source: reply ? 'gemini' : 'fallback',
    });
  } catch {
    return NextResponse.json({ reply: fallbackReply(''), source: 'fallback' });
  }
}
