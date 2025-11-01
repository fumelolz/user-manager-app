import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, User } from '../../services/user';

declare var bootstrap: any;

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss',
})
export class UserForm implements OnChanges {
  @Input() userToEdit: User | null = null;
  @Output() userSaved = new EventEmitter<void>();

  user: User = {
    email: '',
    first_name: '',
    last_name: ''
  };

  isEditMode: boolean = false;
  modalInstance: any;

  constructor(private userService: UserService) {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes['userToEdit'] && this.userToEdit) {
      this.user = { ...this.userToEdit };
      this.isEditMode = true;
      this.openModal();
    }
  }

  openModal() {
    const modalElement = document.getElementById('userModal');
    if (modalElement) {
      this.modalInstance = new bootstrap.Modal(modalElement);
      this.modalInstance.show();
    }
  }

  closeModal() {
    if (this.modalInstance) {
      this.modalInstance.hide();
    }
    this.resetForm();
  }

  resetForm() {
    this.user = {
      email: '',
      first_name: '',
      last_name: ''
    };
    this.isEditMode = false;
  }

  async onSubmit() {
    try {
      if (this.isEditMode && this.user.id) {
        await this.userService.updateUser(this.user.id, this.user);
        alert('Usuario actualizado exitosamente');
      } else {
        await this.userService.createUser(this.user);
        alert('Usuario creado exitosamente');
      }
      this.closeModal();
      this.userSaved.emit();
    } catch (error) {
      console.error('Error saving user:', error);
      alert('Error al guardar usuario');
    }
  }

  openNewUserModal() {
    this.resetForm();
    this.openModal();
  }
}
