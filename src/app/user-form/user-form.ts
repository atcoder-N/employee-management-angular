import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { User } from '../Services/user';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-user-form',
  standalone: true,

  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule
  ],

  templateUrl: './user-form.html',
  styleUrls: ['./user-form.css']
})
export class UserForm implements OnInit {

  registerForm: FormGroup;

  constructor(
    private _fb: FormBuilder,
    private _userEmp: User,
    private _dialogRef: MatDialogRef<UserForm>,

    // 👇 dialog se data receive
    @Inject(MAT_DIALOG_DATA) public data: any

  ) {

    this.registerForm = this._fb.group({

      FullName: ['', Validators.required],
      Email: ['', [Validators.required, Validators.email]],
      Phone: ['', Validators.required],
      Department: ['', Validators.required],
      Salary: ['', Validators.required]

    });

  }

  ngOnInit(): void {

    // 👇 EDIT / VIEW ke time form me data show karega
    if (this.data) {
      this.registerForm.patchValue(this.data);
    }

  }

  onFormSubmit() {

    if (this.registerForm.valid) {

      // 👇 EDIT MODE
      if (this.data) {

        this._userEmp.update(this.data.id, this.registerForm.value).subscribe({
          next: () => {

            alert("Employee updated successfully");

            this._dialogRef.close(true);

          },
          error: (err) => {
            console.error(err);
          }
        });

      }

      // 👇 ADD MODE
      else {

        this._userEmp.addUser(this.registerForm.value).subscribe({
          next: () => {

            alert("Employee added successfully");

            this._dialogRef.close(true);

          },
          error: (err) => {
            console.error(err);
          }
        });

      }

    }

  }

}