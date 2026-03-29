import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = signal('todo-app');
  task:string = '';
  taskList:{id:number,name:string}[] = [];
  addTask(){
    this.taskList.push({id:this.taskList.length+1,name:this.task});
  }
  deleteTask(){
   this.task=''
  }

  refresh(){
    this.task='';
  }
}
