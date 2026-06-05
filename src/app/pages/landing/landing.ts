import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-landing',
  // standalone: true,
  imports: [FormsModule],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})



export class Landing {
  constructor(private router: Router) {}
  trainerName: string = '';
 
  login() {
    if(!this.trainerName.trim()){
    alert('Please enter trainer name');
    return;
   }

    localStorage.setItem(
    'trainer',
    this.trainerName
    );

    this.router.navigateByUrl('/catalogue');
  }
}
