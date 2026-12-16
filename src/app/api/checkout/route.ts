import { NextResponse } from 'next/server';

// Los pagos de HP Digital & AI Agency se coordinan exclusivamente por WhatsApp.
// Se conserva la ruta para responder de forma explícita a enlaces o clientes antiguos.
export async function POST() {
  return NextResponse.json(
    {
      error: 'El checkout en línea está deshabilitado. Confirma el importe y solicita los datos de pago por WhatsApp.',
      paymentChannel: 'whatsapp',
    },
    { status: 410 }
  );
}
