import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar} from './navbar/navbar';
import { Seccion1 } from './seccion1/seccion1';
import { Seccion2 } from './seccion2/seccion2';
import { Seccion3 } from './seccion3/seccion3';
import { Seccion4 } from './seccion4/seccion4';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Navbar,Seccion1,Seccion2,Seccion3,Seccion4],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dolo-tarea');
}
