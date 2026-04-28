import { Component } from '@angular/core';
import { addIcons } from 'ionicons';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { arrowForwardOutline } from 'ionicons/icons';

import {  
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonCard, 
  IonCardContent, 
  IonCardHeader, 
  IonCardSubtitle, 
  IonCardTitle, 
  IonAvatar,
  IonButton,
  IonIcon,
  IonInput
} from '@ionic/angular/standalone';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonAvatar, IonButton, RouterLink, IonIcon, IonInput, FormsModule, CommonModule],
})
export class HomePage {
  constructor() {
    addIcons({ 
      'arrow-forward-outline': arrowForwardOutline,
    });
  }
}
