import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pizza',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pizza.html',
  styleUrl: './pizza.css',
})
export class Pizza implements OnInit {

  pizzaData: any[] = [];

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadPizza();
  }

  // Fetch pizza data from the API.
  async loadPizza() {
    try {
      const response = await fetch("http://localhost:3000/pizza");
      const data = await response.json();

      console.log("Pizza Data:", data);
      this.pizzaData = data;
      this.cdr.detectChanges();

    } catch (error) {
      console.log("Error:", error);
    }
  }

  // Send the selected pizza to the toppings page.
  addToCart(pizza: any) {

    console.log("Add to cart ka data", pizza);

    // safer navigation state
    this.router.navigate(['/ingredients'], {
      state: { pizza }
    });
  }
}
