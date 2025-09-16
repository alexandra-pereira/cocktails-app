import { Injectable, computed, signal } from '@angular/core';
import { Cocktail } from '../../shared/models/cocktail';
import { cocktails as SEED } from '../../shared/data/cocktails.data';

@Injectable({ providedIn: 'root' })
export class CocktailsService {
  // Seed directly from TS file
  private readonly _all = signal<Cocktail[]>(SEED);

  private readonly _query = signal<string>('');
  private readonly _selectedName = signal<string | null>(null);

  readonly filtered = computed(() => {
    const q = this._query().trim().toLowerCase();
    if (!q) return this._all();
    return this._all().filter(c => c.name.toLowerCase().includes(q));
  });

  readonly selected = computed(() => {
    const key = this._selectedName();
    if (!key) return null;
    return this._all().find(c => c.name === key) ?? null;
  });

  setQuery(q: string) { this._query.set(q); }
  selectByName(name: string) { this._selectedName.set(name); }

  toggleLike(name: string) {
    this._all.update(list =>
      list.map(c => c.name === name ? { ...c, liked: !c.liked } : c)
    );
  }

  // Expose read helpers if you like
  getQuery() { return this._query(); }

  create(c: Omit<Cocktail, 'liked'>) {
  // Avoid duplicates by name
  this._all.update(list => {
    if (list.some(x => x.name === c.name)) return list;
    return [...list, { ...c, liked: false }];
  });
}

  update(name: string, changes: Partial<Omit<Cocktail, 'name'>>) {
    this._all.update(list =>
      list.map(c => c.name === name ? { ...c, ...changes } : c)
    );
  }

  remove(name: string) {
    this._all.update(list => list.filter(c => c.name !== name));
    if (this._selectedName() === name) this._selectedName.set(null);
  }

}