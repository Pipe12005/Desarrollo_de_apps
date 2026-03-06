import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Pagina1 } from "./paginas/pagina1/pagina1";
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TodoComponent } from './todo/todo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, CommonModule, TodoComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  // root component; todo logic lives in <app-todo>
}