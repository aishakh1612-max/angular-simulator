import { Component } from '@angular/core';
import { AsyncPipe, NgClass } from '@angular/common';
import { MessageService } from '../../services/message.service';
import { MessageType } from '../../../enums/MessageType';

@Component({
  selector: 'app-message',
  imports: [NgClass, AsyncPipe],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {
  public readonly MessageType = MessageType;
  public messages$;

  constructor(private messageService: MessageService) {
    this.messages$ = this.messageService.messages$;
  }

  public closeMessage(id: number): void {
    this.messageService.closeMessage(id);
  }
}