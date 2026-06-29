import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-shoppingcart',
  imports: [CommonModule],
  templateUrl: './shoppingcart.html',
  styleUrl: './shoppingcart.css',
})
export class Shoppingcart implements OnInit {
  cartData: any[] = [];

  constructor(
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCart();
  }

  async loadCart() {
    try {
      const token = await this.authService.getToken();
      const response = await fetch('http://localhost:3000/shoppingcart', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Unable to load cart');
      }

      const data = await response.json();
      this.cartData = Array.isArray(data) ? data : data.data || [];
      this.cdr.detectChanges();
    } catch (error) {
      console.log(error);
      this.cartData = [];
      this.cdr.detectChanges();
    }
  }

  async deleteClick(cart: any) {
    try {
      const token = await this.authService.getToken();
      const response = await fetch(`http://localhost:3000/shoppingcartDelete/${cart._id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Unable to delete cart item');
      }

      await this.loadCart();
    } catch (error) {
      console.log('Error:', error);
    }
  }

  async updateQty(cart: any, change: number) {
    const newQuantity = (cart.quantity || 1) + change;

    if (newQuantity < 1) return;

    const currentTotal = Number(cart.total_price ?? cart.price);
    const singlePrice = currentTotal / (cart.quantity || 1);
    const newPrice = singlePrice * newQuantity;

    try {
      const token = await this.authService.getToken();
      const response = await fetch(`http://localhost:3000/shoppingcartUpdate/${cart._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          quantity: newQuantity,
          price: newPrice,
        }),
      });

      if (!response.ok) {
        throw new Error('Unable to update cart item');
      }

      const updatedCart = await response.json();
      cart.quantity = updatedCart.quantity;
      cart.price = updatedCart.price;
      cart.total_price = updatedCart.total_price || updatedCart.price;
      await this.loadCart();
      this.cdr.detectChanges();
    } catch (error) {
      console.log(error);
    }
  }
}
