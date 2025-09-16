import { Injectable, signal, computed } from '@angular/core';

export type UserRole = 'admin' | 'user';
export interface User {
  id: string;
  name: string;
  role: UserRole;
  cocktails: string[]; // cocktail names the user owns
}

const seed: User[] = [
  { id: 'u1', name: 'Admin', role: 'admin', cocktails: ['Mojito'] },
  { id: 'u2', name: 'Alice', role: 'user',  cocktails: ['Cosmopolitan'] },
];

@Injectable({ providedIn: 'root' })
export class UsersService {
  private readonly _list = signal<User[]>(seed);
  readonly list = computed(() => this._list());

  create(u: Omit<User, 'id'>) {
    const id = crypto.randomUUID();
    this._list.update(xs => [...xs, { ...u, id }]);
  }

  update(id: string, changes: Partial<Omit<User, 'id'>>) {
    this._list.update(xs => xs.map(u => u.id === id ? { ...u, ...changes } : u));
  }

  remove(id: string) {
    this._list.update(xs => xs.filter(u => u.id !== id));
  }

  addCocktail(id: string, cocktailName: string) {
    this._list.update(xs => xs.map(u =>
      u.id !== id || u.cocktails.includes(cocktailName)
        ? u
        : { ...u, cocktails: [...u.cocktails, cocktailName] }
    ));
  }

  removeCocktail(id: string, cocktailName: string) {
    this._list.update(xs => xs.map(u =>
      u.id !== id ? u : { ...u, cocktails: u.cocktails.filter(n => n !== cocktailName) }
    ));
  }
}
