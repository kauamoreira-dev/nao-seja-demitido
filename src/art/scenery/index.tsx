import { isRemote } from '../../engine/engine'
import type { Place, Scene } from '../../engine/types'
import type { Light } from './light'
import { BusBack, BusFront, CheckoutFront, MarketBack } from './market'
import { HomeBack, HomeFront, MeetingBack, MeetingFront, OfficeBack, OfficeFront } from './office'
import { RestaurantBack, RestaurantFront } from './restaurant'


interface LayerProps {
  place: Place
  scene: Scene
  light: Light
}

/** Fundo + plano médio. */
export function Backdrop({ place, scene, light }: LayerProps) {
  const props = scene.props ?? []
  switch (place) {
    case 'escritorio':
      return <OfficeBack light={light} time={scene.time} />
    case 'reuniao':
      return <MeetingBack light={light} props={props} />
    case 'casa':
      return <HomeBack light={light} />
    case 'salao':
    case 'mesa':
    case 'cozinha':
      return <RestaurantBack light={light} place={place} props={props} />
    case 'caixa':
      return <MarketBack light={light} props={props} />
    case 'onibus':
      return <BusBack light={light} />
  }
}

/** Primeiro plano: fica na frente dos personagens. */
export function Foreground({ place, scene, light }: LayerProps) {
  const props = scene.props ?? []
  switch (place) {
    case 'escritorio':
      return <OfficeFront screen={scene.screen} remote={isRemote(scene)} props={props} light={light} />
    case 'reuniao':
      return <MeetingFront props={props} />
    case 'casa':
      return <HomeFront />
    case 'salao':
    case 'mesa':
    case 'cozinha':
      return <RestaurantFront place={place} props={props} />
    case 'caixa':
      return <CheckoutFront screen={scene.screen} props={props} />
    case 'onibus':
      return <BusFront />
  }
}
