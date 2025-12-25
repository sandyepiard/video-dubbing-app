import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: '/video-editor', pathMatch: 'full' },
    { path: 'video-editor', loadComponent: () => import('./pages/video-editor/video-editor').then(m => m.VideoEditor) },
];
