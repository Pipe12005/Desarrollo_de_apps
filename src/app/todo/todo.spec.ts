import { TestBed, ComponentFixture } from '@angular/core/testing';
import { TodoComponent } from './todo';

describe('TodoComponent', () => {
  let component: TodoComponent;
  let fixture: ComponentFixture<TodoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TodoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add a task', () => {
    component.tarea = 'Test Task';
    component.agregarTarea();
    expect(component.tareas.length).toBe(1);
    expect(component.tareas[0]).toBe('Test Task');
  });

  it('should clear input after adding task', () => {
    component.tarea = 'Test Task';
    component.agregarTarea();
    expect(component.tarea).toBe('');
  });

  it('should not add empty task', () => {
    component.tarea = '   ';
    component.agregarTarea();
    expect(component.tareas.length).toBe(0);
  });

  it('should remove a task', () => {
    component.tareas = ['Task 1', 'Task 2', 'Task 3'];
    component.eliminarTarea(1);
    expect(component.tareas.length).toBe(2);
    expect(component.tareas).toEqual(['Task 1', 'Task 3']);
  });
});
