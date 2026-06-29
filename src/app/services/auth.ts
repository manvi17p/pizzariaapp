import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface AppUser {
  displayName: string;
  email: string;
  token: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly storageKey = 'pizzariaapp_user';
  private readonly userSubject = new BehaviorSubject<AppUser | null>(this.readUser());

  readonly user$ = this.userSubject.asObservable();

  login(email: string, password: string): Promise<{ user: AppUser }> {
    if (!email || !password) {
      return Promise.reject(new Error('Please fill all fields'));
    }

    const user = this.createUser(email);
    this.saveUser(user);
    return Promise.resolve({ user });
  }

  signup(username: string, email: string, password: string): Promise<AppUser> {
    if (!username || !email || !password) {
      return Promise.reject(new Error('Please fill all fields'));
    }

    const user = this.createUser(email, username);
    this.saveUser(user);
    return Promise.resolve(user);
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
    this.userSubject.next(null);
  }

  async getToken(): Promise<string> {
    const user = this.userSubject.value;

    if (!user) {
      throw new Error('Please login first');
    }

    return user.token;
  }

  private createUser(email: string, displayName = email.split('@')[0]): AppUser {
    return {
      displayName,
      email,
      token: btoa(`${email}:${Date.now()}`),
    };
  }

  private readUser(): AppUser | null {
    try {
      const value = localStorage.getItem(this.storageKey);
      return value ? JSON.parse(value) as AppUser : null;
    } catch {
      return null;
    }
  }

  private saveUser(user: AppUser): void {
    localStorage.setItem(this.storageKey, JSON.stringify(user));
    this.userSubject.next(user);
  }
}
