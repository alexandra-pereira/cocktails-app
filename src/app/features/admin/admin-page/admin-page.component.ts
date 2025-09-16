import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin-page',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
    <nav style="padding:12px;display:flex;gap:.75rem;justify-content:flex-end">
      <a routerLink="/admin"><b>Admin</b></a>
      <a routerLink="/cocktails">Cocktails</a>
      <a routerLink="/cart">Cart</a>
    </nav>

    <div style="display:grid;grid-template-columns:220px 1fr;gap:16px;padding:16px">
      <aside style="border:1px solid #eee;border-radius:12px;padding:12px">
        <h3 style="margin-top:0">Menus</h3>
        <ul style="list-style:none;padding:0">
          <li><a routerLink="cocktails">Cocktails</a></li>
          <li><a routerLink="users">Users</a></li>
        </ul>
      </aside>

      <section style="border:1px solid #eee;border-radius:12px;padding:16px;min-height:300px">
        <router-outlet />
      </section>
    </div>
  `
})
export class AdminPageComponent {}
