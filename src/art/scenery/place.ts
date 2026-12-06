import { isRemote } from '../../engine/engine'
import type { Place, ProfessionPack, Scene } from '../../engine/types'

/** Onde a cena acontece, se o conteúdo não disser: deduzido da profissão, do formato e de quem fala. */
export function placeOf(pack: ProfessionPack, scene: Scene): Place {
  if (scene.place) return scene.place
  switch (pack.setting) {
    case 'escritorio':
      return scene.format === 'reuniao' ? 'reuniao' : 'escritorio'
    case 'restaurante':
      if (scene.speaker === 'tiao') return 'cozinha'
      if (scene.speaker === 'arnaldo' && !isRemote(scene)) return 'mesa'
      return 'salao'
    case 'mercado':
      return 'caixa'
  }
}
