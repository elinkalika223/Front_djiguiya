import { Routes } from '@angular/router';

export const routes: Routes = [
 
  {
    path: '',
    redirectTo: 'connexion',
    pathMatch: 'full',
  },
  {
    path: 'page-demarage',
    loadComponent: () => import('./parrainespace/page-demarage/page-demarage.page').then( m => m.PageDemaragePage)
  },
  {
    path: 'choixconnexion',
    loadComponent: () => import('./parrainespace/choixconnexion/choixconnexion.page').then( m => m.ChoixconnexionPage)
  },
  {
    path: 'connexion',
    loadComponent: () => import('./parrainespace/connexion/connexion.page').then( m => m.ConnexionPage)
  },
  {
    path: 'inscription',
    loadComponent: () => import('./parrainespace/inscription/inscription.page').then( m => m.InscriptionPage)
  },
  {
    path: 'motdepassoublie',
    loadComponent: () => import('./parrainespace/motdepassoublie/motdepassoublie.page').then( m => m.MotdepassoubliePage)
  },
  {
    path: 'acceuil',
    loadComponent: () => import('./parrainespace/acceuil/acceuil.page').then( m => m.AcceuilPage)
  },

];
