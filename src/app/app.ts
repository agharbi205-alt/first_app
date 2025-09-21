import { Component, signal } from '@angular/core';
import { Todo} from "./todo/todo";
//import { Home} from "./home/home";
@Component({
  selector: 'app-root',
  //imports:[Home],
 imports:[Todo],
  templateUrl: './app.html',
  //template: '', inline template
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('first_app');
}
