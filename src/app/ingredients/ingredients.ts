import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-ingredients',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ingredients.html',
  styleUrl: './ingredients.css',
})
export class Ingredients implements OnInit {
  ingredientsData: any[] = [];
  selectedPizza: any;
  selectedIngredients: any[] = [];
  showAlert: boolean = false;
  isDisabled: boolean = false;

  constructor(
    private router: Router,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.selectedPizza = history.state?.pizza;

    if (!this.selectedPizza) {
      this.showAlert = true;
      this.isDisabled = true;
    }

    fetch('http://localhost:3000/ingredients')
      .then((response) => response.json())
      .then((data) => {
        this.ingredientsData = data;
        this.cdr.detectChanges();
      })
      .catch((error) => console.log(error));
  }

  toggleIngredient(item: any) {
    if (this.isDisabled) {
      alert('Please select a base pizza first');
      return;
    }

    const index = this.selectedIngredients.findIndex(
      ingredient => ingredient.tname === item.tname
    );

    if (index === -1) {
      this.selectedIngredients.push(item);
    } else {
      this.selectedIngredients.splice(index, 1);
    }
  }

  isSelected(item: any): boolean {
    return this.selectedIngredients.some(
      ingredient => ingredient.tname === item.tname
    );
  }

  skipToppings() {
    if (!this.selectedPizza) {
      this.router.navigate(['/shoppingcart']);
      return;
    }

    this.addPizzaToCart(this.selectedPizza);
  }

  async goToCart() {
    if (!this.selectedPizza) {
      alert('Please select a base pizza first');
      return;
    }

    const addedIngredients = this.selectedIngredients.map(item => ({
      id: item.id,
      name: item.tname,
      price: item.price,
      image: item.image,
    }));

    const ingredientsPrice = addedIngredients.reduce(
      (total, item) => total + Number(item.price || 0),
      0
    );

    const totalPrice = Number(this.selectedPizza.price || 0) + ingredientsPrice;

    const cartItem = {
      id: this.selectedPizza.id,
      name: this.selectedPizza.name,
      price: totalPrice,
      total_price: totalPrice,
      quantity: this.selectedPizza.quantity || 1,
      image: this.selectedPizza.image,
      addedIngredients,
    };

    try {
      const token = await this.authService.getToken();

      const response = await fetch('http://localhost:3000/shoppingcart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(cartItem),
      });

      if (!response.ok) {
        throw new Error('Unable to add item to cart');
      }

      alert('Pizza with toppings added to cart');
      this.router.navigate(['/shoppingcart']);
    } catch (error) {
      console.log(error);
      alert('Please login first');
      this.router.navigate(['/login']);
    }
  }

  async addPizzaToCart(pizza: any) {
    try {
      const token = await this.authService.getToken();

      const response = await fetch('http://localhost:3000/shoppingcart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          id: pizza.id,
          name: pizza.name,
          price: pizza.price,
          total_price: pizza.price,
          quantity: pizza.quantity || 1,
          image: pizza.image,
          addedIngredients: [],
        }),
      });

      if (!response.ok) {
        throw new Error('Unable to add item to cart');
      }

      this.router.navigate(['/shoppingcart']);
    } catch (error) {
      console.log(error);
      alert('Please login first');
      this.router.navigate(['/login']);
    }
  }

  async addToCart(item: any) {
    if (this.isDisabled) return;

    const pizzaData = this.selectedPizza;
    const addedIngredients = [{
      id: item.id,
      name: item.tname,
      price: item.price,
      image: item.image,
    }];

    const cartItem = pizzaData
      ? {
          id: pizzaData.id,
          name: pizzaData.name,
          price: pizzaData.price + item.price,
          total_price: pizzaData.price + item.price,
          quantity: pizzaData.quantity || 1,
          image: pizzaData.image,
          addedIngredients,
        }
      : {
          id: item.id,
          name: item.tname,
          price: item.price,
          total_price: item.price,
          quantity: 1,
          image: item.image,
          addedIngredients: [],
        };

    try {
      const token = await this.authService.getToken();

      const response = await fetch('http://localhost:3000/shoppingcart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(cartItem),
      });

      if (!response.ok) {
        throw new Error('Unable to add item to cart');
      }

      this.router.navigate(['/shoppingcart']);
    } catch (error) {
      console.log(error);
      alert('Please login first');
      this.router.navigate(['/login']);
    }
  }
}
