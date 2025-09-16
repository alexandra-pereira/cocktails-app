import { Component, EventEmitter, Input, Output, signal } from '@angular/core';

type Model = { imageUrl: string; name: string; description: string; ingredients: string[] };

@Component({
  selector: 'app-cocktail-form',
  standalone: true,
  template: `
    <h3 style="margin-top:0">{{ title }}</h3>

    <div style="display:grid;gap:8px;max-width:720px">
      <label>
        <div>Name</div>
        <input [value]="model().name" (input)="patch('name', $any($event.target).value)" />
      </label>

      <label>
        <div>Image URL</div>
        <input [value]="model().imageUrl" (input)="patch('imageUrl', $any($event.target).value)" />
      </label>

      <label>
        <div>Description</div>
        <input [value]="model().description" (input)="patch('description', $any($event.target).value)" />
      </label>

      <div>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>Ingredients (at least 1)</div>
          <button (click)="addIng()">Add ingredient</button>
        </div>

        <ul style="list-style:none;padding:0">
          @for (ing of model().ingredients; let i = $index; track i) {
            <li style="display:flex;gap:6px;align-items:center;margin:.25rem 0">
              <input [value]="ing" (input)="patchIng(i, $any($event.target).value)" style="flex:1" />
              <button (click)="removeIng(i)">X</button>
            </li>
          }
        </ul>
      </div>

      <div style="display:flex;gap:8px;margin-top:8px">
        <button (click)="onSave()" [disabled]="!isValid()">Save</button>
        <button (click)="cancel.emit()">Cancel</button>
      </div>
    </div>
  `
})
export class CocktailFormComponent {
  @Input() title = 'Cocktail';
  @Input() set value(v: Model) {
    // clone to avoid mutating parent state
    this.model.set({ ...v, ingredients: [...v.ingredients] });
  }
  @Output() save = new EventEmitter<Model>();
  @Output() cancel = new EventEmitter<void>();

  model = signal<Model>({ imageUrl: '', name: '', description: '', ingredients: [''] });

  patch<K extends keyof Model>(k: K, val: Model[K]) {
    const m = { ...this.model() };
    (m as any)[k] = val as any;
    this.model.set(m);
  }

  addIng() {
    const m = this.model();
    this.model.set({ ...m, ingredients: [...m.ingredients, ''] });
  }

  removeIng(i: number) {
    const m = this.model();
    this.model.set({ ...m, ingredients: m.ingredients.filter((_, idx) => idx !== i) });
  }

  patchIng(i: number, v: string) {
    const m = this.model();
    const ingredients = m.ingredients.map((x, idx) => (idx === i ? v : x));
    this.model.set({ ...m, ingredients });
  }

  isValid() {
    const m = this.model();
    return m.name.trim().length > 0 && m.ingredients.some(x => x.trim().length > 0);
  }

  onSave() {
    if (!this.isValid()) return;
    this.save.emit(this.model());
  }
}
