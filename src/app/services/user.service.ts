
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, catchError, finalize, of, tap } from 'rxjs';
import { User } from '../user';
import { UserApiService } from './user-api.service';
import { LoaderService } from './loader.service';
import { MessageService } from './message.service';
import { LocalStorageService } from './local-storage.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private usersSubject = new BehaviorSubject<User[]>([]);

  public users$ = this.usersSubject.asObservable();

  constructor(
    private userApiService: UserApiService,
    private loaderService: LoaderService,
    private messageService: MessageService,
    private localStorageService: LocalStorageService
  ) {}

  public setUsers(users: User[]): void {
    this.usersSubject.next(users);
    this.localStorageService.setItem('users', users);
  }

  public getUsers(): Observable<User[]> {
    return this.users$;
  }

  public loadUsers(): Observable<User[]> {
    const savedUsers = this.localStorageService.getItem<User[]>('users');

    if (savedUsers) {
      this.setUsers(savedUsers);
      return this.users$;
    }

    this.loaderService.showLoader();

    return this.userApiService.getUsers().pipe(
      tap(users => this.setUsers(users)),
      catchError(() => {
        this.messageService.showError('Не удалось загрузить пользователей');
        return of([]);
      }),
      finalize(() => this.loaderService.hideLoader())
    );
  }

  public deleteUser(id: number): void {
    const users = this.usersSubject.getValue();
    const updatedUsers = users.filter(user => user.id !== id);

    this.setUsers(updatedUsers);
  }

  public addUser(user: User): void {
    const users = this.usersSubject.getValue();
    this.setUsers([...users, user]);
  }
}
