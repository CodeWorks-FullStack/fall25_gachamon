import { AppState } from "../AppState.js"


class GachamonService {
  setActiveGachamon(gachamonName) {
    let selectedGacha = AppState.gachamons.find((gachamon) => gachamon.name == gachamonName)
    console.log('🐕‍🦺💽', selectedGacha)
    AppState.activeGachamon = selectedGacha
    console.log(AppState)
  }

  getRandomGachamon() {
    let randomIndex = Math.floor(Math.random() * AppState.gachamons.length)
    console.log('🎲🐕‍🦺', randomIndex);
    let randomGachamon = AppState.gachamons[randomIndex]
    console.log('🎲💽', randomGachamon)
    AppState.activeGachamon = randomGachamon
    // also add it to my personal collection
    AppState.myGachamons.push(randomGachamon)
    console.table(AppState.myGachamons);

  }

  getRandomGachamonComplex() {
    let totalRarityNumber = AppState.gachamons.reduce((acc, curr) => curr.rarity + acc, 0)
    console.log('total 🎲', totalRarityNumber);
    let sortedGachas = AppState.gachamons.toSorted((a, b) => a.rarity - b.rarity)
    console.log('sorted', sortedGachas)
  }
}

export const gachamonService = new GachamonService()