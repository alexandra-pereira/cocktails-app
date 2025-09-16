import { Injectable, computed, signal } from '@angular/core';

type CartRow = { name: string; count: number };

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _rows = signal<Record<string, number>>({});

  readonly list = computed<CartRow[]>(
    () => Object.entries(this._rows()).map(([name, count]) => ({ name, count }))
  );
  readonly isEmpty = computed(() => this.list().length === 0);

  addIngredients(ings: string[]) {
    this._rows.update(curr => {
      const next = { ...curr };
      for (const ing of ings) next[ing] = (next[ing] ?? 0) + 1;
      return next;
    });
  }

  inc(name: string) {
    this._rows.update(curr => ({ ...curr, [name]: (curr[name] ?? 0) + 1 }));
  }

  dec(name: string) {
    this._rows.update(curr => {
      const next = { ...curr };
      const q = (next[name] ?? 0) - 1;
      if (q <= 0) delete next[name]; else next[name] = q;
      return next;
    });
  }

  remove(name: string) {
    this._rows.update(curr => {
      const next = { ...curr };
      delete next[name];
      return next;
    });
  }

  clear() { this._rows.set({}); }
}
