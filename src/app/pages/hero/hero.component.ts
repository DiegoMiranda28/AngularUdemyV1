import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {

  name = signal("ironman");
  age = signal(45);


  getHeroDescription(){
    return `${ this.name() } - ${ this.age() }`;
  }

  changeHero(){
    this.name.update(name => name = 'spiderman');
    this.age.update(age => age = 22);
  }

  changeAge(){
    this.age.update(age => age = 60);
  }

  resetForm(){
    this.name = signal('ironman');
    this.age = signal(45)
  }

}
