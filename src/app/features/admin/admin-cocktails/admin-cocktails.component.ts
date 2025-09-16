import { Component, computed, inject, signal } from '@angular/core';
import { CocktailsService } from '../../../core/services/cocktails.service';
import { CocktailFormComponent } from '../cocktail-form/cocktail-form.component';

type FormCocktail = {
  imageUrl: string;
  name: string;
  description: string;
  ingredients: string[];
};

@Component({
  selector: 'app-admin-cocktails',
  standalone: true,
  imports: [CocktailFormComponent],
  template: `
    <header style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
      <h2 style="margin:0">Cocktails (Admin)</h2>
      <button (click)="startCreate()">New</button>
    </header>

    <!-- Top tabs like the mockup: list | new -->
    <div style="display:flex;gap:12px;margin-bottom:8px">
      <button (click)="tab.set('list')"  [disabled]="tab() === 'list'">list</button>
      <button (click)="tab.set('new')"   [disabled]="tab() === 'new'">new</button>
    </div>

    @if (tab() === 'list') {
      <div>
        <ul style="list-style:none;padding:0;max-width:720px">
          @for (c of all(); track c.name) {
            <li style="display:flex;justify-content:space-between;align-items:center;border:1px solid #eee;border-radius:10px;padding:.5rem .75rem;margin:.4rem 0">
              <div>
                <strong>{{ c.name }}</strong>
                <small style="opacity:.7;display:block">{{ c.description }}</small>
              </div>
              <div style="display:flex;gap:8px">
                <button (click)="edit(c.name)">Edit</button>
                <button (click)="remove(c.name)">Delete</button>
              </div>
            </li>
          }
        </ul>
      </div>
    }

    @if (tab() === 'new') {
      <app-cocktail-form
        [title]="'Create a cocktail'"
        [value]="form()"
        (save)="create($event)"
        (cancel)="tab.set('list')"
      />
    }

    @if (tab() === 'edit') {
      <app-cocktail-form
        [title]="'Edit ' + editingName()"
        [value]="form()"
        (save)="saveEdit($event)"
        (cancel)="cancelEdit()"
      />
    }
  `
})
export class AdminCocktailsComponent {
  private readonly svc = inject(CocktailsService);

  all = computed(() => this.svc.filtered() /* or this.svc.getAll() */);

  tab = signal<'list'|'new'|'edit'>('list');
  editingName = signal<string | null>(null);

  form = signal<FormCocktail>({
    imageUrl: '',
    name: '',
    description: '',
    ingredients: ['']
  });

  startCreate() {
    this.form.set({ imageUrl: '', name: '', description: '', ingredients: [''] });
    this.tab.set('new');
  }

  create(data: FormCocktail) {
    if (data.ingredients.filter(i => i.trim()).length === 0) return;
    this.svc.create({ ...data });
    this.tab.set('list');
  }

  edit(name: string) {
    const c = this.svc.filtered().find(x => x.name === name);
    if (!c) return;
    this.editingName.set(name);
    this.form.set({
      imageUrl: c.imageUrl,
      name: c.name, // name is read-only in edit to keep it the key
      description: c.description,
      ingredients: [...c.ingredients]
    });
    this.tab.set('edit');
  }

  saveEdit(data: FormCocktail) {
    if (data.ingredients.filter(i => i.trim()).length === 0) return;
    const key = this.editingName();
    if (!key) return;
    this.svc.update(key, {
      imageUrl: data.imageUrl,
      description: data.description,
      ingredients: data.ingredients
    });
    this.editingName.set(null);
    this.tab.set('list');
  }

  cancelEdit() {
    this.editingName.set(null);
    this.tab.set('list');
  }

  remove(name: string) {
    this.svc.remove(name);
  }
}
