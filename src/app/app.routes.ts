import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'pagination'
    },
    {
        path: 'pagination',
        loadComponent: () => import('./pagination/pagination.component').then((m) => m.PaginationComponent)
    },

    {path: '**', redirectTo: 'pagination'}
];
