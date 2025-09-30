import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonImg } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-page-demarage',
  templateUrl: './page-demarage.page.html',
  styleUrls: ['./page-demarage.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton, IonImg]
})
export class PageDemaragePage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  setTimeout(() => {
    this.router.navigateByUrl('/choixconnexion', { replaceUrl: true });
  }, 6000);
  }

}
