import { Component, ViewChild, OnInit, AfterViewInit } from '@angular/core';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { User } from '../Services/user';
import { UserForm } from '../user-form/user-form';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit, AfterViewInit {

  displayedColumns: string[] = [
    'FullName',
    'Email',
    'Phone',
    'Department',
    'Salary',
    'actions'
  ];

  dataSource = new MatTableDataSource<any>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private dialog: MatDialog,
     private _userEmp: User, 
     private router: Router) {
     }

  ngOnInit() {
    this.getUsersList();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  getUsersList() {
    this._userEmp.get().subscribe((res: any) => {
      this.dataSource.data = res;
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  openUserform() {
    const dialogRef = this.dialog.open(UserForm, {
      width: '550px'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) this.getUsersList();
    });
  }

  viewEmployee(row: any) {
    this.dialog.open(UserForm, {
      width: '550px',
      data: row
    });
  }

  editEmployee(row: any) {
    const dialogRef = this.dialog.open(UserForm, {
      width: '550px',
      data: row
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) this.getUsersList();
    });
  }

  deleteEmployee(row: any) {
    if (confirm("Are you sure?")) {
      this._userEmp.delete(row.id).subscribe(() => {
        this.getUsersList();
      });
    }
  }

  logout(){
    localStorage.removeItem("login"); // login remove
    this.router.navigate(['/login']); // redirect to login
  }


}