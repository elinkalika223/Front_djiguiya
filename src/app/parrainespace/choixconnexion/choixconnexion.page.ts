import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-choixconnexion',
  templateUrl: './choixconnexion.page.html',
  styleUrls: ['./choixconnexion.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton]
})
export class ChoixconnexionPage {

  selectedRole: string | null = null; // "parrain" ou "parent"

  constructor(private router: Router) {}

  // Lorsqu'on clique sur une carte
  selectRole(role: string) {
    this.selectedRole = role;
  }

  // Lorsqu'on clique sur "Suivant"
  goToConnexion() {
    if (!this.selectedRole) {
      alert('Veuillez sélectionner un type de compte avant de continuer.');
      return;
    }

    if (this.selectedRole === 'parrain') {
      this.router.navigateByUrl('/connexion');
    } else if (this.selectedRole === 'parent') {
      this.router.navigateByUrl('/connexion');
    }
}
}
