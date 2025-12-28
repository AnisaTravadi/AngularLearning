import { CanActivateFn } from '@angular/router';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
export const authGuard: CanActivateFn = (route, state) => {
 const router = inject(Router);

  // Technical Step: Check if the token exists
  const isUserLoggedIn = localStorage.getItem('isUserLoggedIn');

  if (isUserLoggedIn === 'true') {
    return true;
  } else {
    router.navigateByUrl('/login');
    return false;
  }
};
