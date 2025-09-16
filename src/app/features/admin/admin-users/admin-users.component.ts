import { Component, computed, inject, signal } from '@angular/core';
import { UsersService, User, UserRole } from '../../../core/services/users.service';
import { CocktailsService } from '../../../core/services/cocktails.service'; 

type FormUser = { name: string; role: UserRole; cocktails: string[] };

@Component({
  selector: 'app-admin-users',
  standalone: true,
  template: `
    <header style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
      <h2 style="margin:0">Users (Admin)</h2>
      <button (click)="startCreate()">New user</button>
    </header>

    <div style="display:flex;gap:12px;margin-bottom:8px">
      <button (click)="tab.set('list')"  [disabled]="tab() === 'list'">list</button>
      <button (click)="tab.set('new')"   [disabled]="tab() === 'new'">new</button>
      @if (tab() === 'edit') {
        <span style="opacity:.7">editing: {{ editing()?.name }}</span>
      }
    </div>

    @if (tab() === 'list') {
      <ul style="list-style:none;padding:0;max-width:760px">
        @for (u of users(); track u.id) {
          <li style="display:flex;justify-content:space-between;align-items:center;border:1px solid #eee;border-radius:10px;padding:.5rem .75rem;margin:.4rem 0">
            <div>
              <strong>{{ u.name }}</strong>
              <small style="opacity:.7;margin-left:6px">({{ u.role }})</small>
              <div style="opacity:.8">cocktails: {{ u.cocktails.join(', ') || '—' }}</div>
            </div>
            <div style="display:flex;gap:8px">
              <button (click)="openEdit(u.id)">Edit</button>
              <button (click)="remove(u.id)">Delete</button>
            </div>
          </li>
        }
      </ul>
    }

    @if (tab() === 'new' || tab() === 'edit') {
      <div style="display:grid;gap:8px;max-width:760px">
        <label>
          <div>Name</div>
          <input [value]="form().name" (input)="set('name', $any($event.target).value)" />
        </label>

        <label>
          <div>Role</div>
          <select [value]="form().role" (change)="set('role', $any($event.target).value)">
            <option value="admin">admin</option>
            <option value="user">user</option>
          </select>
        </label>

        <div>
          <div>Add cocktails to this user</div>
          <div style="display:flex;gap:6px;align-items:center;margin:.25rem 0">
            <select #sel>
              @for (c of allCocktails(); track c.name) {
                <option [value]="c.name">{{ c.name }}</option>
              }
            </select>
            <button (click)="addCocktail(sel.value)">Add</button>
          </div>

          <ul style="list-style:none;padding:0">
            @for (name of form().cocktails; track name) {
              <li style="display:flex;justify-content:space-between;align-items:center;border:1px solid #eee;border-radius:8px;padding:.35rem .5rem;margin:.25rem 0">
                <span>{{ name }}</span>
                <button (click)="removeCocktail(name)">X</button>
              </li>
            }
          </ul>
        </div>

        <div style="display:flex;gap:8px;margin-top:8px">
          @if (tab() === 'new') {
            <button (click)="create()" [disabled]="!valid()">Save</button>
            <button (click)="tab.set('list')">Cancel</button>
          } @else {
            <button (click)="saveEdit()" [disabled]="!valid()">Save</button>
            <button (click)="tab.set('list')">Cancel</button>
          }
        </div>
      </div>
    }
  `
})
export class AdminUsersComponent {
  private readonly usersSvc = inject(UsersService);
  private readonly cocktailsSvc = inject(CocktailsService);

  users = computed(() => this.usersSvc.list());
  allCocktails = computed(() => this.cocktailsSvc.filtered());

  tab = signal<'list'|'new'|'edit'>('list');
  editingId = signal<string | null>(null);

  form = signal<FormUser>({ name: '', role: 'user', cocktails: [] });

  set<K extends keyof FormUser>(k: K, v: FormUser[K]) {
    const f = { ...this.form() };
    (f as any)[k] = v;
    this.form.set(f);
  }

  addCocktail(name: string) {
    if (!name) return;
    const f = this.form();
    if (f.cocktails.includes(name)) return;
    this.form.set({ ...f, cocktails: [...f.cocktails, name] });
  }
  removeCocktail(name: string) {
    const f = this.form();
    this.form.set({ ...f, cocktails: f.cocktails.filter(n => n !== name) });
  }

  valid() { return this.form().name.trim().length > 0; }

  startCreate() {
    this.form.set({ name: '', role: 'user', cocktails: [] });
    this.tab.set('new');
  }
  create() {
    const f = this.form();
    this.usersSvc.create({ name: f.name, role: f.role, cocktails: f.cocktails });
    this.tab.set('list');
  }

  editing() {
    const id = this.editingId();
    return this.users().find(u => u.id === id) ?? null;
  }
  openEdit(id: string) {
    const u = this.users().find(x => x.id === id);
    if (!u) return;
    this.editingId.set(id);
    this.form.set({ name: u.name, role: u.role, cocktails: [...u.cocktails] });
    this.tab.set('edit');
  }
  saveEdit() {
    const id = this.editingId();
    if (!id) return;
    const f = this.form();
    this.usersSvc.update(id, { name: f.name, role: f.role, cocktails: f.cocktails });
    this.editingId.set(null);
    this.tab.set('list');
  }

  remove(id: string) { this.usersSvc.remove(id); }
}
