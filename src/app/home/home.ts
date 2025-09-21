import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  text="home page";//sna3t une attribut
  url1="https://vectorseek.com/wp-content/uploads/2023/07/Angular-Logo-Vector.svg-.png";
  url2="https://www.pikodat.com/images/Angular_gradient.png";
  url=this.url1;

  changeLogo=()=>{ // sna3t fonction
    console.log("Changing logo...")
    this.url=(this.url === this.url1)?this.url2:this.url1;
  }
}
