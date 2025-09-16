import { Routes } from '@angular/router';
import { CocktailsPageComponent } from './features/cocktails/cocktails-page/cocktails-page.component';
import { AdminPageComponent }     from './features/admin/admin-page/admin-page.component';
import { CartPageComponent }      from './features/cart/cart-page/cart-page.component';
import { canActivateAdmin }       from './core/guards/admin.guard';
import { AdminCocktailsComponent } from './features/admin/admin-cocktails/admin-cocktails.component';
import { AdminUsersComponent }     from './features/admin/admin-users/admin-users.component';

export const routes: Routes = [
  { path: '', redirectTo: 'cocktails', pathMatch: 'full' },
  { path: 'cocktails', component: CocktailsPageComponent },
  { path: 'cart',      component: CartPageComponent },
  {
    path: 'admin',
    component: AdminPageComponent,
    canActivate: [canActivateAdmin],
    children: [
      { path: '', redirectTo: 'cocktails', pathMatch: 'full' },
      { path: 'cocktails', component: AdminCocktailsComponent },
      { path: 'users',     component: AdminUsersComponent },
    ]
  },
  { path: '**', redirectTo: 'cocktails', pathMatch: 'full' },
];
