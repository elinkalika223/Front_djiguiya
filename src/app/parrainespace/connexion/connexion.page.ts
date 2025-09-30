import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonButton, IonItem, IonIcon, IonInput } from '@ionic/angular/standalone';
import { Router, RouterModule } from '@angular/router';
import { NavigationStart, NavigationEnd, NavigationError } from '@angular/router'; // Ajout des imports pour le debugging

@Component({
  selector: 'app-connexion',
  templateUrl: './connexion.page.html',
  styleUrls: ['./connexion.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonInput,
    ReactiveFormsModule,
    CommonModule,
    IonButton,
    IonItem,
    IonIcon,
    RouterModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ConnexionPage {
  loginForm: FormGroup;
  showPassword: boolean = false;

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    // Debugging des routes - supprimez cette partie après résolution
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        console.log('Navigation vers:', event.url);
      }
      if (event instanceof NavigationEnd) {
        console.log('Navigation réussie vers:', event.url);
      }
      if (event instanceof NavigationError) {
        console.error('Erreur de navigation:', event.error);
      }
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    console.log('Formulaire soumis', this.loginForm.value);
    
    if (this.loginForm.valid) {
      console.log('Formulaire valide, redirection vers acceuil');
      this.router.navigateByUrl('/acceuil', { replaceUrl: true });
    } else {
      console.log('Formulaire invalide');
      console.log('Erreurs email:', this.loginForm.get('email')?.errors);
      console.log('Erreurs password:', this.loginForm.get('password')?.errors);
      
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched() {
    Object.keys(this.loginForm.controls).forEach(key => {
      const control = this.loginForm.get(key);
      if (control) {
        control.markAsTouched();
      }
    });
  }

  loginWithGoogle() { 
    console.log('Connexion avec Google');
    this.router.navigateByUrl('/acceuil', { replaceUrl: true });
  }
  
  loginWithFacebook() { 
    console.log('Connexion avec Facebook');
    this.router.navigateByUrl('/acceuil', { replaceUrl: true });
  }
}