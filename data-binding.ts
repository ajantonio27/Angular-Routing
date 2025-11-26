import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule, CommonModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
  message = 'Welcome to Angular Data Binding!';
  clickCount = 0;
  imageUrl = 'https://angular.io/assets/images/logos/angular/angular.svg';
  isDisabled = false;
  textColor = '#333333';
  fontSize = 16;
  isActive = false;
  hasError = false;
  yourName = '';
  showContent = false;
  selectedOption = 'option1';
  isHighlighted = false;
  bgColor = '#667eea';
  userInput = '';
  items = ['HTML', 'CSS', 'JavaScript', 'Angular', 'TypeScript'];

  handleClick() {
    this.clickCount++;
  }
}
