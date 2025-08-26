import { ExampleController } from './controllers/ExampleController.js';
import { GachamonController } from './controllers/GachamonController.js';

class App {

  // ExampleController = new ExampleController() // ☑️ you can remove this - example only

  gachamonController = new GachamonController()

}

window['app'] = new App()


