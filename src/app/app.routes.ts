import { Routes } from '@angular/router';
import { Catalogue } from './pages/catalogue/catalogue';

import { Landing } from './pages/landing/landing';
import { authGuard } from './guards/auth-guard';
import { Trainer } from './pages/trainer/trainer';
import { loginGuard } from './guards/login-guard';

export const routes: Routes = [
    {
        path: 'catalogue',
        component: Catalogue,
        canActivate: [authGuard]
    },
    {
        path: '',
        component: Landing,
        canActivate: [loginGuard]
    },
    {
        path: 'trainer',
        component: Trainer,
        canActivate: [authGuard]
    },
    
];
