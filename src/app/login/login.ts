import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, MatIconModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  email: string = '';
  password: string = '';

  constructor(private router: Router) {}

  loginUser() {

    //  basic validation
    if (!this.email || !this.password) {
      alert("Please fill all fields");
      return;
    }

    //  login check
    if (this.email === "admin@gmail.com" && this.password === "1234") {

      localStorage.setItem("login", "true");

      //  redirect to dashboard
      this.router.navigate(['/dashboard']);

    } else {
      alert("Invalid email or password");
    }
  }

}