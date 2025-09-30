import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-motdepassoublie',
  templateUrl: './motdepassoublie.page.html',
  styleUrls: ['./motdepassoublie.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule,ReactiveFormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class MotdepassoubliePage implements OnInit {

  resetForm: FormGroup;
  showPassword1 = false;
  showPassword2 = false;

  constructor(private fb: FormBuilder) {
    this.resetForm = this.fb.group({
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
    });
  }
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  togglePassword(field: number) {
    if (field === 1) {
      this.showPassword1 = !this.showPassword1;
    } else {
      this.showPassword2 = !this.showPassword2;
    }
  }

  onSubmit() {
    if (this.resetForm.valid) {
      console.log('Formulaire soumis', this.resetForm.value);
    } else {
      console.log('Formulaire invalide');
    }
  }

}
