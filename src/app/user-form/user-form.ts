import { Component } from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { User } from '../Services/user';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm {


registerForm : FormGroup;

constructor(private _fb : FormBuilder, private _userEmp: User, private _dialogRef :MatDialogRef<UserForm>){

  
this.registerForm = this._fb.group({

FullName : '',
Email : '',
Phone : '',
Department : '',
Salary : ''


});
}


onFormSubmit(){
  
  if (this.registerForm.value) {
    console.log(this.registerForm.value);
    this._userEmp.addUser(this.registerForm.value).subscribe(res =>{
      alert("Employee added Succesfully");
      this._dialogRef.close();

    })
    
  }
}

}
