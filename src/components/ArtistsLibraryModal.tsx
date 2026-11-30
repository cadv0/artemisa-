import React, { useState } from 'react';
import { CloseSvg } from './SvgIcons';

interface ArtistBio {
  id: string;
  name: string;
  title: string;
  epoch: string;
  avatarColor: string;
  summary: string;
  signatureStyle: string;
  funFact: string;
}

export const ArtistsLibraryModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const [selectedId, setSelectedId] = useState('artemisia');

  if (!isOpen) return null;

  const artists: ArtistBio[] = [
    {
      id: 'artemisia',
      name: 'Artemisia Gentileschi',
      title: 'Pionera del Claroscuro y Heroína del Arte',
      epoch: '1593 - 1656 | Roma, Italia',
      avatarColor: '#15803d',
      summary:
        'Una de las pintoras más brillantes e influyentes del Barroco mundial. Primera mujer en ser admitida en la prestigiosa Accademia delle Arti del Disegno en Florencia. Sus personajes femeninos destacan por su coraje, determinación y fuerza expresiva inquebrantable.',
      signatureStyle:
        'Tenebrismo y claroscuro dramático, pinceladas ricas en texturas de terciopelo y seda, y anatomías enérgicas en plena acción.',
      funFact:
        'Su padre Orazio era pintor y le enseñó a moler pigmentos desde niña. Llegó a pintar para reyes y príncipes de toda Europa en una época donde casi no permitían a las mujeres ser artistas profesionales.',
    },
    {
      id: 'vincent',
      name: 'Vincent van Gogh',
      title: 'El Mago de los Remolinos y el Color Emocional',
      epoch: '1853 - 1890 | Países Bajos y Francia',
      avatarColor: '#d97706',
      summary:
        'Pintor postimpresionista que revolucionó el arte moderno al usar el color puro y trazos ondulantes para plasmar la intensidad del alma humana y la vibración de la naturaleza.',
      signatureStyle:
        'Técnica de empaste grueso (impasto) aplicada directamente con la espátula o el tubo de pintura, pinceladas rítmicas como llamas de fuego.',
      funFact:
        'Escribió más de 600 cartas ilustradas a su hermano Theo contándole sus experimentos con mezclas de azul cobalto y amarillo cromo.',
    },
    {
      id: 'leonardo',
      name: 'Leonardo da Vinci',
      title: 'El Polímata de la Curiosidad Infinita',
      epoch: '1452 - 1519 | Florencia, Italia',
      avatarColor: '#4338ca',
      summary:
        'Pintor, anatomista, botánico, músico, ingeniero e inventor. Considerado uno de los mayores genios que jamás hayan vivido. Buscaba entender cómo funciona cada detalle de la creación.',
      signatureStyle:
        'Sfumato (difuminado sin bordes perceptibles), perspectiva atmosférica azulada y composiciones piramidales armónicas.',
      funFact:
        'Escribía todos sus cuadernos personales al revés (escritura especular en espejo) de derecha a izquierda, ¡solo se podían leer frente a un espejo!',
    },
    {
      id: 'frida',
      name: 'Frida Kahlo',
      title: 'La Pintora de la Resiliencia y la Identidad',
      epoch: '1907 - 1954 | Coyoacán, México',
      avatarColor: '#be123c',
      summary:
        'Artista mexicana universal que transformó el dolor y los desafíos de su salud en un himno de color, alegría popular mexicana, autorretratos íntimos y naturaleza viva.',
      signatureStyle:
        'Simbolismo autobiográfico, colores vibrantes de la cultura mesoamericana y flora y fauna tropical que abrazan al retratado.',
      funFact:
        'Tenía en su Casa Azul un caballete especial montado sobre su cama para poder seguir pintando recostada cuando no podía levantarse.',
    },
    {
      id: 'monet',
      name: 'Claude Monet',
      title: 'El Poeta de los Reflejos y la Luz del Agua',
      epoch: '1840 - 1926 | París y Giverny, Francia',
      avatarColor: '#0284c7',
      summary:
        'Líder y fundador del Impresionismo. Su cuadro "Impresión, sol naciente" dio nombre a todo el movimiento revolucionario que sacó a los artistas del taller al aire libre (plein air).',
      signatureStyle:
        'Manchas yuxtapuestas de color puro que se funden en el ojo del observador, series del mismo motivo a diferentes horas del día.',
      funFact:
        'Construyó su propio jardín con un estanque de nenúfares y un puente japonés en Giverny para poder pintar las flores flotantes desde el amanecer hasta el anochecer.',
    },
  ];

  const current = artists.find((a) => a.id === selectedId) || artists[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-950/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border-4 border-rose-300 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-rose-50 via-pink-50 to-orange-50 px-6 py-4 border-b border-rose-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-rose-500 text-white flex items-center justify-center shadow-md font-bold text-lg font-heading">
              B
            </span>
            <div>
              <h2 className="text-xl font-bold text-rose-950 font-heading">
                Biblioteca de Grandes Artistas
              </h2>
              <p className="text-xs text-rose-800">
                Biografías ilustradas, secretos de taller y curiosidades históricas
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-rose-100 text-rose-900 transition-colors"
          >
            <CloseSvg size={22} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Sidebar Artist List */}
          <div className="md:col-span-4 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500 block mb-2">
              Índice de Artistas
            </span>
            {artists.map((artist) => (
              <button
                key={artist.id}
                type="button"
                onClick={() => setSelectedId(artist.id)}
                className={`w-full text-left p-3 rounded-2xl transition-all flex items-center gap-3 border ${
                  selectedId === artist.id
                    ? 'bg-rose-50 border-rose-400 shadow-sm'
                    : 'bg-white border-stone-200 hover:bg-stone-50'
                }`}
              >
                <div
                  style={{ backgroundColor: artist.avatarColor }}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-xs"
                >
                  {artist.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="truncate">
                  <h4 className="text-xs font-bold text-stone-900 truncate">
                    {artist.name}
                  </h4>
                  <p className="text-[10px] text-stone-500 truncate">{artist.epoch.split('|')[1]}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Main Bio Card */}
          <div className="md:col-span-8 bg-stone-50 p-6 rounded-3xl border border-stone-200 space-y-4">
            <div className="border-b border-stone-200 pb-3">
              <span className="text-[11px] font-bold text-rose-600 uppercase tracking-widest block">
                {current.epoch}
              </span>
              <h3 className="text-2xl font-bold text-stone-900 font-heading mt-1">
                {current.name}
              </h3>
              <p className="text-xs font-bold text-stone-600">{current.title}</p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-800 mb-1">
                Biografía y Legado
              </h4>
              <p className="text-xs text-stone-700 leading-relaxed">{current.summary}</p>
            </div>

            <div className="p-3.5 bg-white rounded-2xl border border-stone-200">
              <h4 className="text-xs font-bold uppercase tracking-wider text-purple-900 mb-1">
                Técnica y Estilo Distintivo
              </h4>
              <p className="text-xs text-stone-700 leading-relaxed">{current.signatureStyle}</p>
            </div>

            <div className="p-3.5 bg-amber-50 rounded-2xl border border-amber-200">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 mb-1">
                ¿Sabías Qué? (Curiosidad para Niños)
              </h4>
              <p className="text-xs text-amber-900 leading-relaxed">{current.funFact}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
