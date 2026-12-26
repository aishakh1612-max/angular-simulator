
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Message } from '../message';
import { MessageType } from '../../enums/MessageType';

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  private messagesSubject = new BehaviorSubject<Message[]>([]);

  public messages$ = this.messagesSubject.asObservable();
  public get messages(): Message[] {
  return this.messagesSubject.value;
}

  private nextId = 1;

  public showWarn(text: string): void {
    this.addMessage(text, MessageType.Warn);
  }

  public showError(text: string): void {
    this.addMessage(text, MessageType.Error);
  }

  public showSuccess(text: string): void {
    this.addMessage(text, MessageType.Success);
  }

  public showInfo(text: string): void {
    this.addMessage(text, MessageType.Info);
  }

  private addMessage(text: string, type: MessageType): void {
    const message: Message = {
      id: this.nextId++,
      text,
      type
    };

    this.messagesSubject.next([
      message,
      ...this.messagesSubject.value
    ]);

    setTimeout(() => {
      this.closeMessage(message.id);
    }, 5000);
  }

  public closeMessage(id: number): void {
    this.messagesSubject.next(
      this.messagesSubject.value.filter(
        message => message.id !== id
      )
    );
  }
}
