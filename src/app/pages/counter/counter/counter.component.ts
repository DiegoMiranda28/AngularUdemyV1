import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css'
})
export class CounterComponent {

  counter: number = 10;
  counterSignal = signal(10); // uso se señales, 

  // Señales: el objetivo es redenderizar solo un objeto, no todo el componente

  increaseBy(){
    this.counter += 1;  
    //this.counterSignal.set(this.counterSignal() + 1); // no se usa para actualizar un valor anterior
    this.counterSignal.update(current => current + 1); // esta es la mejor manera para actualizar un signal de un valor anterior
  }

  resetCounter(){
    this.counter = 10;
    this.counterSignal = signal(10); 
  }

  decreaseBy(){
    this.counter -= 1;
  }

}
