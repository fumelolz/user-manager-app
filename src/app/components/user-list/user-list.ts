import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService, User } from '../../services/user';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss',
})
export class UserList implements OnInit {
  users: User[] = [];
  loading: boolean = false;
  
  // Propiedades de paginación del servidor
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 0;
  totalUsers: number = 0;
  pages: number[] = [];
  
  @Output() editUser = new EventEmitter<User>();

  constructor(private userService: UserService) {}

  async ngOnInit() {
    await this.loadUsers();
  }

  async loadUsers() {
    this.loading = true;
    try {
      const response = await this.userService.getUsers(this.currentPage, this.itemsPerPage);
      this.users = response.data;
      this.totalPages = response.total_pages;
      this.totalUsers = response.total;
      this.itemsPerPage = response.per_page;
      this.updatePages();
    } catch (error) {
      console.error('Error loading users:', error);
      alert('Error al cargar usuarios');
    } finally {
      this.loading = false;
    }
  }

  updatePages() {
    this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  async goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      await this.loadUsers();
    }
  }

  async nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      await this.loadUsers();
    }
  }

  async previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      await this.loadUsers();
    }
  }

  onEdit(user: User) {
    this.editUser.emit(user);
  }

  async onDelete(id: number) {
    if (!confirm('¿Estás seguro de eliminar este usuario?')) {
      return;
    }
    
    try {
      await this.userService.deleteUser(id);
      alert('Usuario eliminado exitosamente');
      await this.loadUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
      alert('Error al eliminar usuario');
    }
  }
}
