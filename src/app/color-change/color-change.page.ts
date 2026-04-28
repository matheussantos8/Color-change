import { Component, OnInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import { arrowBackOutline } from 'ionicons/icons';
import { RouterLink } from '@angular/router';

import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar,
  IonButton,
  IonBackButton,
  IonLabel,
  IonItem,
  NavController,
  IonRange
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-color-change',
  templateUrl: './color-change.page.html',
  styleUrls: ['./color-change.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle,
            IonToolbar, CommonModule, FormsModule,
            IonButton, 
            IonBackButton,
            IonLabel, IonItem,
            IonRange
          ]
})
export class ColorChangePage implements OnInit {

  valR: number = 0;
  valG: number = 0;
  valB: number = 0;

  
  corDoBotao1: string = 'var(--ion-color-primary)';

  constructor(private navCtrl: NavController, private el: ElementRef) { 
    addIcons({
      arrowBackOutline,
    });
  } 

  ngOnInit() {
    
  }

 
  getCorAtual(): string {
    return `rgb(${this.valR}, ${this.valG}, ${this.valB})`;
  }

  

  
  mudarCorDoBotao() {
    this.corDoBotao1 = this.getCorAtual();
  }

  
  mudarCorDeFundo() {
    
    const ionContent = this.el.nativeElement.querySelector('ion-content');

    if (ionContent) {
      ionContent.style.setProperty('--background', this.getCorAtual());
    }
  }
} 
