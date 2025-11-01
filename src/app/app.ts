import { Component, ViewChild } from '@angular/core';
import { UserList } from './components/user-list/user-list';
import { UserForm } from './components/user-form/user-form';
import { User } from './services/user';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UserList, UserForm],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'Gestor de Usuarios con Axios';
  userToEdit: User | null = null;

  @ViewChild(UserList) userListComponent!: UserList;

  onEditUser(user: User) {
    this.userToEdit = user;
  }

  onUserSaved() {
    this.userToEdit = null;
    this.userListComponent.loadUsers();
  }
}
