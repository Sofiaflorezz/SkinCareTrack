import { BookOpen, Shield, Droplet, Sun, Heart } from 'lucide-react';

const consejos = [
  {
    id: 1,
    titulo: 'Protección Solar Diaria',
    icono: Shield,
    color: 'orange',
    contenido: [
      'Usa protector solar con FPS 30 o superior todos los días, incluso en días nublados.',
      'Aplica 30 minutos antes de la exposición al sol y reaplica cada 2 horas.',
      'No olvides proteger áreas sensibles como orejas, cuello y dorso de las manos.',
      'El protector solar es la mejor defensa contra el envejecimiento prematuro y el cáncer de piel.',
    ],
  },
  {
    id: 2,
    titulo: 'Hidratación Adecuada',
    icono: Droplet,
    color: 'blue',
    contenido: [
      'Bebe al menos 8 vasos de agua al día para mantener tu piel hidratada desde adentro.',
      'La deshidratación puede hacer que tu piel se vea seca, opaca y sin vida.',
      'Combina la hidratación interna con cremas hidratantes adecuadas para tu tipo de piel.',
      'Los alimentos ricos en agua como frutas y verduras también contribuyen a la hidratación.',
    ],
  },
  {
    id: 3,
    titulo: 'Rutina de Limpieza',
    icono: Heart,
    color: 'pink',
    contenido: [
      'Limpia tu rostro dos veces al día: por la mañana y antes de dormir.',
      'Usa un limpiador suave adecuado para tu tipo de piel para evitar irritaciones.',
      'Nunca te vayas a dormir con maquillaje, esto puede obstruir los poros y causar brotes.',
      'Seca tu rostro con toallas limpias y suaves, evitando frotar agresivamente.',
    ],
  },
  {
    id: 4,
    titulo: 'Exposición Solar Inteligente',
    icono: Sun,
    color: 'yellow',
    contenido: [
      'Evita la exposición directa al sol entre las 10 AM y las 4 PM cuando los rayos son más intensos.',
      'Usa ropa protectora, sombreros y gafas de sol cuando estés al aire libre.',
      'Busca la sombra siempre que sea posible durante las horas pico de sol.',
      'Recuerda que la exposición solar acumulativa puede causar daño a largo plazo.',
    ],
  },
  {
    id: 5,
    titulo: 'Consistencia es Clave',
    icono: BookOpen,
    color: 'purple',
    contenido: [
      'Una rutina de cuidado de la piel efectiva requiere consistencia y paciencia.',
      'Los resultados pueden tardar varias semanas en ser visibles, no te desanimes.',
      'Adapta tu rutina según las estaciones y las necesidades cambiantes de tu piel.',
      'Consulta con un dermatólogo si experimentas problemas persistentes o cambios en tu piel.',
    ],
  },
];

export default function Educacion() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-1">
          Educación en Cuidado de la Piel
        </h2>
        <p className="text-gray-600">
          Consejos dermatológicos basados en evidencia científica
        </p>
      </div>

      <div className="space-y-6">
        {consejos.map((consejo) => {
          const Icon = consejo.icono;
          const colorClasses = {
            orange: 'bg-orange-100 text-orange-600',
            blue: 'bg-blue-100 text-blue-600',
            pink: 'bg-pink-100 text-pink-600',
            yellow: 'bg-yellow-100 text-yellow-600',
            purple: 'bg-purple-100 text-purple-600',
          };

          return (
            <div
              key={consejo.id}
              className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-md border border-blue-100"
            >
              <div className="flex items-start mb-4">
                <div className={`p-3 rounded-lg ${colorClasses[consejo.color]}`}>
                  <Icon size={24} />
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {consejo.titulo}
                  </h3>
                </div>
              </div>
              
              <ul className="space-y-3">
                {consejo.contenido.map((punto, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-blue-500 mr-2 mt-1">•</span>
                    <span className="text-gray-700 leading-relaxed">{punto}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Nota Final */}
      <div className="mt-6 bg-gradient-to-r from-blue-50 to-pink-50 rounded-xl p-6 border border-blue-200">
        <p className="text-sm text-gray-700 leading-relaxed">
          <strong className="text-gray-800">Nota importante:</strong> Estos consejos son generales y 
          no reemplazan la consulta con un profesional de la salud. Si tienes preocupaciones específicas 
          sobre tu piel, te recomendamos consultar con un dermatólogo certificado.
        </p>
      </div>
    </div>
  );
}


