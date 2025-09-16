export type UserRole = 'admin' | 'user';
export interface User {
  id: string;
  name: string;
  role: UserRole;
  cocktails: string[]; // cocktail ids owned by the user
}
