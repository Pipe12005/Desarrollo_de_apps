import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css'],
})
export class TodoComponent {
  nuevaTarea: string = '';
  listaTareas: string[] = [];

  agregarTarea(): void {
    if (this.nuevaTarea.trim() === '') {
      return;
    }
    this.listaTareas.push(this.nuevaTarea);
    this.nuevaTarea = '';
  }
}
