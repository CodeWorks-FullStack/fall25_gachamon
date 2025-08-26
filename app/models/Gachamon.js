

export class Gachamon {
  constructor(name, picture, detailedPicture, type, rarity) {
    this.name = name
    this.picture = picture
    this.detailedPicture = detailedPicture
    this.type = type
    this.rarity = rarity
  }


  // NOTE properties on classes are created BEFORE the constructor, properties can "Reflect" properly
  // listCard = `
  // <p>${this.name} ${this.picture}</p>
  // `

  // NOTE getter, it's a property that calculates it's value when "accessed", behaves like a function with a return
  get listCard() {
    // NOTE start simple
    // return `
    //  <p>${this.name} </p>
    // `

    return `
    <article class="col-md-2">
      <div class="card ${this.type} shadow-sm" 
       onclick="app.gachamonController.selectGachamon('${this.name}')">
        <div class="card-body text-center">
          <div class="fs-3">
          ${this.picture}
          </div>
          <div class="fw-bold">
          ${this.name}
          </div>
        </div>
      </div>
    </article>
    `
  }

  get activeCard() {
    return `
      <div class="col-8 text-center">
        <div class="active-card my-2 p-3 ${this.type}">
          <div class="card-body">
            <img class="" src="${this.detailedPicture}" alt="">
            <h3 class="fw-bold my-2">${this.name}</h3>
            <div class="d-flex justify-content-between">
              <span class="fw-bold ${this.type}-tag">${this.type}</span>
              <span>${this.rarityStars}</span>
            </div>
          </div>
        </div>
      </div>
    `
  }

  get rarityStars() {
    console.log('calculating the stars')
    let stars = ''

    for (let i = 0; i < this.rarity; i += 1) {
      stars += '⭐'
    }
    return stars
  }
}