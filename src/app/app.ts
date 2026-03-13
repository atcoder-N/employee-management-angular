import { Component, signal, ViewChild, OnInit, AfterViewInit } from '@angular/core';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';

import { User } from './Services/user';
import { UserForm } from './user-form/user-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatDialogModule,
    MatToolbarModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit, AfterViewInit {

  protected readonly title = signal('EMP_Mangement');

  // 👇 actions column add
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

  constructor(private dialog: MatDialog, private _userEmp: User) {}

  ngOnInit() {
    this.getUsersList();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  // API se data lana
  getUsersList() {
    this._userEmp.get().subscribe((res: any) => {
      this.dataSource.data = res;
    });
  }

  // Search filter
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  // Add Employee Dialog
  openUserform() {

    const dialogRef = this.dialog.open(UserForm, {
      width: '550px'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.getUsersList();
      }
    });

  }

  // 👁 VIEW EMPLOYEE
  viewEmployee(row: any) {
    this.dialog.open(UserForm, {
      width: '550px',
      data: row
    });
  }

  // ✏ EDIT EMPLOYEE
  editEmployee(row: any) {

    const dialogRef = this.dialog.open(UserForm, {
      width: '550px',
      data: row
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.getUsersList();
      }
    });

  }

  // 🗑 DELETE EMPLOYEE
  deleteEmployee(row: any) {

    const confirmDelete = confirm("Are you sure you want to delete this employee?");

    if (confirmDelete) {

      this._userEmp.delete(row.id).subscribe(() => {
        this.getUsersList();  // table refresh
      });

    }

  }

}