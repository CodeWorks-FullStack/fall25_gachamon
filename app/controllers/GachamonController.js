import { AppState } from "../AppState.js"
import { gachamonService } from "../services/GachamonService.js"


export class GachamonController {
  constructor() {
    console.log('🦧🐘🎮')
    console.table(AppState.gachamons)
    console.log(AppState.gachamons)
    this.drawGachamonCards()
    // NOTE setup for automatically drawing, based on changes to data
    // Listener || Observer
    // watch the 'activeGachamon' if an event occurs, then 'drawActiveGachamon'
    AppState.on('activeGachamon', this.drawActiveGachamon)
    AppState.on('myGachamons', this.drawMyGachamons)
    // this.drawActiveGachamon()
  }

  drawGachamonCards() {
    console.log('✏️🦧🐘 drawing gachamon')
    let gachamonCardsElement = document.getElementById('gachamon-cards')
    let cardsContent = ''
    AppState.gachamons.forEach((gachamon) => {
      cardsContent += gachamon.listCard
    })
    // console.log('🦧🐘🖼️', cardsContent)// lets us see the content before we draw it
    gachamonCardsElement.innerHTML = cardsContent
  }

  drawActiveGachamon() {
    console.log('✏️💽', AppState.activeGachamon)
    let activeGachamonElement = document.getElementById('active-gachamon')
    let activeContent = AppState.activeGachamon.activeCard
    activeGachamonElement.innerHTML = activeContent
  }

  drawMyGachamons() {
    console.log('✏️😁🙌🐘')
    let myGachamonsElement = document.getElementById('my-gachamons')
    let myGachamonCards = ''
    AppState.myGachamons.forEach((gachamon) => {
      myGachamonCards += gachamon.listCard
    })
    myGachamonsElement.innerHTML = myGachamonCards
  }

  selectGachamon(gachamonName) {
    console.log('👉 selecting', gachamonName)
    gachamonService.setActiveGachamon(gachamonName) // changes the active
    // this.drawActiveGachamon() // then draw the change
  }

  getRandomGachamon() {
    console.log('🎲')
    gachamonService.getRandomGachamon()
    // gachamonService.getRandomGachamonComplex()
    // this.drawActiveGachamon()
  }


}