import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Ingredients } from './ingredients/ingredients';
import { Login } from './login/login';
import { PageNotFound } from './page-not-found/page-not-found';
import { Payment } from './payment/payment';
import { Pizza } from './pizza/pizza';
import { Shoppingcart } from './shoppingcart/shoppingcart';
import { SignUp } from './sign-up/sign-up';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'signup', component: SignUp },
  { path: 'home', component: Home },
  { path: 'pizza', component: Pizza },
  { path: 'ingredients', component: Ingredients },
  { path: 'shoppingcart', component: Shoppingcart },
  { path: 'payment', component: Payment },
  { path: '**', component: PageNotFound },
];
