import type { Metadata } from 'next';
import AnimaliaDemoApp from '@/components/demos/animalia/AnimaliaDemoApp';

export const metadata: Metadata = {
  title: 'Veterinaria Animalia — Demo Tienda, Agente IA 24/7 y Admin',
  description:
    'Demo interactivo para Veterinaria Animalia: farmacia y vacunas, pet shop, membresías tipo gimnasio, agente IA 24/7 y panel administrador con calendario editable.',
};

export default function AnimaliaDemoPage() {
  return <AnimaliaDemoApp />;
}
