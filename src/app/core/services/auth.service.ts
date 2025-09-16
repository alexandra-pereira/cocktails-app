import { Injectable, signal } from '@angular/core';
import { UserRole } from '../../shared/models/user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private role = signal<UserRole>('admin'); // temp for dev
  currentRole() { return this.role(); }
  setRole(r: UserRole) { this.role.set(r); }
}
