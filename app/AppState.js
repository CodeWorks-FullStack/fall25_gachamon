import { Gachamon } from './models/Gachamon.js'
import { EventEmitter } from './utils/EventEmitter.js'
import { createObservableProxy } from './utils/ObservableProxy.js'

class ObservableAppState extends EventEmitter {

  gachamons = [
    new Gachamon('Tiny', '🐘', 'https://em-content.zobj.net/source/skype/289/elephant_1f418.png', 'stomper', 1),
    new Gachamon('JoJo', '🐅', 'https://em-content.zobj.net/source/animated-noto-color-emoji/427/tiger_1f405.gif', 'slasher', 1),
    new Gachamon('Dr. Strange', '🦒', 'https://em-content.zobj.net/source/microsoft-teams/400/giraffe_1f992.png', 'womper', 2),
    new Gachamon('Oslo', '🦧', 'https://em-content.zobj.net/source/microsoft-teams/400/orangutan_1f9a7.png', 'intellectual', 1),
    new Gachamon('Club', '🐧', 'https://em-content.zobj.net/source/microsoft-teams/400/penguin_1f427.png', 'slasher', 2),
  ]

  // NOTE the application is starting with none of them "selected" or set as the active
  /** @type {Gachamon} this is a special note for vscode, to know we want to treat this like a Gachamon, even though it's starting null */
  activeGachamon = null

  myGachamons = []

}

export const AppState = createObservableProxy(new ObservableAppState())