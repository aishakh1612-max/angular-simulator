import { Component, Input, Output, EventEmitter } from '@angular/core';
import { User } from '../../../user';

@Component({
  selector: 'app-user-card',
  imports: [],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.scss',
})
export class UserCardComponent {
  @Input({ required: true }) user!: User;

  @Output() deleteUser = new EventEmitter<User>();
}