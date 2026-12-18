import { Component } from '@angular/core';
import { MessageService } from '../../services/message.service';
import { MessageType } from '../../../enums/MessageType';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-message',
  imports: [NgClass],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {
  public readonly MessageType = MessageType;

  constructor(private messageService: MessageService) {}

  public get messages() {
    return this.messageService.messages;
  }

  public closeMessage(id: number): void {
    this.messageService.closeMessage(id);
  }
}