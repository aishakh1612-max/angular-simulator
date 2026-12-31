import { Component, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { UserService } from '../../services/user.service';
import { MessageComponent } from '../../shared/message/message.component';
import { UserCardComponent } from './user-card/user-card.component';
import { User } from '../../user';
import { UserCreateComponent } from './user-create/user-create.component';

@Component({
  selector: 'app-users',
  imports: [AsyncPipe, MessageComponent, UserCardComponent, UserCreateComponent],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
})
export class UsersComponent implements OnInit {
  public users$;

  constructor(private userService: UserService) {
    this.users$ = this.userService.getUsers();
  }

  ngOnInit(): void {
    this.userService.loadUsers().subscribe();
  }
  public onDeleteUser(user: User): void {
  this.userService.deleteUser(user.id);
}
public onCreateUser(user: User): void {
  this.userService.addUser(user);
}
}