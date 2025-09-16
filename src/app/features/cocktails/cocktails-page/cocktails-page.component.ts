import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CocktailsService } from '../../../core/services/cocktails.service';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-cocktails-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav style="padding:12px;display:flex;gap:.75rem;justify-content:flex-end">
      <a routerLink="/admin">Admin</a>
      <a routerLink="/cocktails"><b>Cocktails</b></a>
      <a routerLink="/cart">Cart</a>
    </nav>

    <div style="display:grid;grid-template-columns:1fr 2fr;gap:16px;padding:16px">
      <!-- Left: list + search -->
      <section>
        <input
          placeholder="Search a cocktail"
          ((input)="setQuery($any($event.target).value)"
          [value]="svc.getQuery()"
          style="width:100%;padding:.5rem;margin:.5rem 0;border:1px solid #ddd;border-radius:8px"
        />

        <ul style="list-style:none;padding:0;margin:0">
          @for (c of svc.filtered(); track c.name) {
            <li
              (click)="select(c.name)"
              style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;padding:.5rem .75rem;border:1px solid #eee;border-radius:8px;margin:.25rem 0"
            >
              <span>{{ c.name }}</span>
              <button (click)="toggleLike(c.name); $event.stopPropagation()"
                      title="favorite"
                      style="border:none;background:none;font-size:16px">
                {{ c.liked ? '♥' : '♡' }}
              </button>
            </li>
          } @empty {
            <li style="color:#777">No results</li>
          }
        </ul>
      </section>

      <!-- Right: details -->
      <section>
        @if (svc.selected(); as sel) {
          <div style="border:1px solid #eee;border-radius:12px;padding:16px">
            <div style="display:flex;gap:16px;align-items:flex-start">
              <div style="flex:1">
                <h2 style="margin:.2rem 0">{{ sel.name }}</h2>
                <p style="opacity:.8">{{ sel.description }}</p>

                <h3>Ingredients</h3>
                <ul style="margin:0 0 12px 18px">
                  @for (ing of sel.ingredients; track ing) {
                    <li>{{ ing }}</li>
                  }
                </ul>

                <div style="display:flex;gap:8px;margin-top:12px">
                  <button (click)="addToCart(sel.ingredients)">Add to cart</button>
                  <button (click)="toggleLike(sel.name)">
                    {{ sel.liked ? 'Unlike' : 'Like' }}
                  </button>
                </div>
              </div>

              <img [src]="sel.imageUrl" alt="{{ sel.name }}"
                   style="width:240px;max-width:40vw;border-radius:12px;object-fit:cover"/>
            </div>
          </div>
        } @else {
          <p>Select a cocktail to see details…</p>
        }
      </section>
    </div>
  `
})
export class CocktailsPageComponent {
  readonly svc = inject(CocktailsService);
  readonly cart = inject(CartService);

  setQuery(v: string) { this.svc.setQuery(v); }
  select(name: string) { this.svc.selectByName(name); }
  toggleLike(name: string) { this.svc.toggleLike(name); }
  addToCart(ings: string[]) { this.cart.addIngredients(ings); }
}
