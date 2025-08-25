import { Component } from '@angular/core';
import { RouterOutlet, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'my-app';
  isDarkMode = false;

  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    document.documentElement.style.setProperty('--background-color', this.isDarkMode ? '#333' : '#fff');
    document.documentElement.style.setProperty('--text-color', this.isDarkMode ? '#eee' : '#333');
    document.documentElement.style.setProperty('--navbar-bg-color', this.isDarkMode ? '#222' : '#f8f9fa');
    document.documentElement.style.setProperty('--navbar-text-color', this.isDarkMode ? '#eee' : '#000');
    document.documentElement.style.setProperty('--card-bg-color', this.isDarkMode ? '#444' : '#fff');
    document.documentElement.style.setProperty('--card-text-color', this.isDarkMode ? '#eee' : '#333');
    document.documentElement.style.setProperty('--list-group-item-bg-color', this.isDarkMode ? '#444' : '#fff');
    document.documentElement.style.setProperty('--list-group-item-text-color', this.isDarkMode ? '#eee' : '#333');
    document.documentElement.style.setProperty('--container-bg-color', this.isDarkMode ? '#272727' : '#fff');
  }
  searchTerm: string = '';

  constructor(private router: Router) { }

  onSearch() {
    this.router.navigate(['/productos'], { queryParams: { search: this.searchTerm } });
  }
}
