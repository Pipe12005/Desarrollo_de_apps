import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.html',
  styleUrls: ['./todo.css']
})
export class TodoComponent {
  tarea: string = '';
  tareas: string[] = [];

  agregarTarea() {
    if (this.tarea.trim() === '') return;

    this.tareas.push(this.tarea);
    this.tarea = '';
  }

  eliminarTarea(index: number) {
    this.tareas.splice(index, 1);
  }
}
