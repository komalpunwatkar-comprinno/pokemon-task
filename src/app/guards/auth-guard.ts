import { CanActivateFn } from '@angular/router';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {

  const trainer = localStorage.getItem('trainer');

  if (trainer) {
    return true;
  }

  const router = inject(Router);

  return router.createUrlTree(['/']);
};