import {
  AceiteBotella, AceiteLiquido, AceiteTapa, Agujas, Base, BotellaCuerpo, BotellaEtiqueta, BotellaTapa,
  CartonPlaca, Contraportada, Espiral, GuardianCuerpo, GuardianTapa, Hojas, MetalPlaca, PapelPlaca,
  PlasticoPlaca, Portada, Tapa, Tarjeta, VidrioPlaca,
} from '../components/portada/partes'

const placa = (nombre, Parte, y, dy, dx = 0) => ({ nombre, Parte, x: 50, y, dx, dy, etiqueta: [244, 56] })
const dePie = (nombre, Parte, dx, dy, etiqueta) => ({ nombre, Parte, x: 95, y: 40, dx, dy, etiqueta })

export const FIGURAS = {
  hero: [
    placa('Cartón', CartonPlaca, 310, 0),
    placa('Papel', PapelPlaca, 298, -56),
    placa('Plástico', PlasticoPlaca, 284, -112),
    placa('Metal', MetalPlaca, 270, -168),
    placa('Vidrio', VidrioPlaca, 254, -224),
  ],
  cuaderno: [
    placa('Contraportada', Contraportada, 300, 50),
    placa('Hojas (papel)', Hojas, 272, 0),
    { ...placa('Espiral (chatarra)', Espiral, 268, -70, -60), etiqueta: [-10, 40] },
    placa('Pasta plastificada', Portada, 264, -150),
  ],
  pet: [
    dePie('Botella PET', BotellaCuerpo, 0, 0, [-70, 250]),
    dePie('Etiqueta', BotellaEtiqueta, 115, 10, [120, 210]),
    dePie('Tapa (se vende aparte)', BotellaTapa, 0, -70, [100, 10]),
  ],
  electronicos: [
    placa('Carcasa y teclado', Base, 290, 60),
    placa('Tarjeta electrónica', Tarjeta, 284, -40),
    placa('Cubierta y pantalla', Tapa, 276, -150),
  ],
  aceites: [
    dePie('Botella plástica', AceiteBotella, 60, 0, [110, 250]),
    dePie('Aceite usado', AceiteLiquido, -65, 10, [-60, 300]),
    dePie('Tapa', AceiteTapa, 60, -70, [100, 10]),
  ],
  hospitalarios: [
    dePie('Guardián rojo', GuardianCuerpo, 0, 20, [-70, 260]),
    dePie('Agujas y lancetas', Agujas, 45, -95, [120, 60]),
    dePie('Tapa de seguridad', GuardianTapa, 0, -45, [-100, 78]),
  ],
}
