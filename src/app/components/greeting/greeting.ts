import { Component, input, inject, signal, OnInit } from '@angular/core';
import { Todos } from '../../services/todos';
import { Todo } from '../../model/todo.type';
import { catchError } from 'rxjs';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-greeting',
  imports: [UpperCasePipe],
  templateUrl: './greeting.html',
  styleUrl: './greeting.scss',
})
export class Greeting implements OnInit {
  message = input('Hello Hello');

  todoService = inject(Todos);
  todoItems = signal<Array<Todo>>([]);

  ngOnInit() {
    // console.log(this.todoService.todoItems);
    // this.todoItems.set(this.todoService.todoItems);

    this.todoService
      .getTodosFromApi()
      .pipe(
        catchError((error) => {
          console.error(error);
          throw error;
        }),
      )
      .subscribe((todos) => {
        this.todoItems.set(todos);
      });
  }
}
