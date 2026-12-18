import { Injectable } from '@angular/core';
import { Message } from '../message';
import { MessageType } from '../../enums/MessageType';

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  private messagesList: Message[] = [];
  private nextId = 1;

  public get messages(): Message[] {
    return this.messagesList;
  }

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

    this.messagesList.unshift(message);

    setTimeout(() => {
      this.closeMessage(message.id);
    }, 5000);
  }

  public closeMessage(id: number): void {
    this.messagesList = this.messagesList.filter(
      message => message.id !== id
    );
  }
}