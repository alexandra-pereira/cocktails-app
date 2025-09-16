import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav style="padding:12px;display:flex;gap:.75rem;justify-content:flex-end">
      <a routerLink="/admin">Admin</a>
      <a routerLink="/cocktails">Cocktails</a>
      <a routerLink="/cart"><b>Cart</b></a>
    </nav>

    <section style="padding:16px">
      <h1>Cart</h1>

      @if (cart.isEmpty()) {
        <p>No ingredients yet. Add from Cocktails page.</p>
      } @else {
        <ul style="list-style:none;padding:0;max-width:640px">
          @for (row of cart.list(); track row.name) {
            <li style="display:flex;justify-content:space-between;align-items:center;border:1px solid #eee;border-radius:10px;padding:.5rem .75rem;margin:.4rem 0">
              <span>{{ row.name }}</span>
              <div style="display:flex;gap:.4rem;align-items:center">
                <button (click)="cart.dec(row.name)">–</button>
                <b>{{ row.count }}</b>
                <button (click)="cart.inc(row.name)">+</button>
                <button (click)="cart.remove(row.name)">remove</button>
              </div>
            </li>
          }
        </ul>
      }
    </section>
  `
})
export class CartPageComponent {
  readonly cart = inject(CartService);
}
