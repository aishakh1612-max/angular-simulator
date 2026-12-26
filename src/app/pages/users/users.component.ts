import { Component, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { UserService } from '../../services/user.service';
import { MessageComponent } from '../../shared/message/message.component';

@Component({
  selector: 'app-users',
  imports: [AsyncPipe, MessageComponent],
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
}