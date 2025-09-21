import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css'
})
export class Todo {
  task='';
  modif='';
  editId:Number=0;
  todos=[
    {id : 1, task : "Présenter les composants Angular", state:"complete"},
    {id : 2, task : "Présenter les mécanisem binding", state :"pending"},
    {id : 3, task : "Introduction aux directives", state:"pending"}
  ]
  ajoutTask=()=>{
    if(this.task!=''){
      this.todos.push(
        {id:this.todos.length+1, task:this.task, state:"pending"})
    }this.task='';
  }
  supprimTask=(id:Number)=>{
      this.todos=this.todos.filter(todo=>todo.id!=id)
  }
  startmodif=(id:Number)=>{
      this.editId=id;
      this.modif=this.todos.find(t=>t.id==id)?.task || '';
  }
  modifTask=()=>{
    const todo=this.todos.find(t=> t.id == this.editId);
    if(todo!=null){
      todo.task=this.modif; 
    }
    this.editId=0;
    this.modif='';
  }
}
