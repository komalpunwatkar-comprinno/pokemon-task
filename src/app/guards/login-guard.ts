import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const loginGuard: CanActivateFn = () => {

  const router = inject(Router);
  const trainer = localStorage.getItem('trainer');

  
  if (trainer) {
    return router.createUrlTree(['/catalogue']);
  }

  return true;
};
