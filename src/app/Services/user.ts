import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class User {

  constructor(private _http: HttpClient) {}

  // ADD EMPLOYEE
  addUser(data:any)
  {
    return this._http.post('http://localhost:3000/employees', data);
  }

  // GET ALL EMPLOYEES
  get()
  {
    return this._http.get('http://localhost:3000/employees');
  }

  // DELETE EMPLOYEE
  delete(id:any)
  {
    return this._http.delete(`http://localhost:3000/employees/${id}`);
  }

  // UPDATE EMPLOYEE
  update(id:any, data:any)
  {
    return this._http.put(`http://localhost:3000/employees/${id}`, data);
  }

}