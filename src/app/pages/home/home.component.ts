
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { MessageService } from '../../services/message.service';
import { MessageType } from '../../../enums/MessageType';
import { Message } from '../../message';

@Component({
  selector: 'app-home',
  imports: [FormsModule, DatePipe, NgTemplateOutlet],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  public currentDate = new Date();

  public title = 'РумТибет';
  public location = '';
  public date = '';
  public participants = '';
  public counter = 0;
  public showDate = true;
  public liveText = '';
  public isLoading = true;

  public benefits = [
    {
      icon: '👥',
      title: 'Опытный гид',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
    },
    {
      icon: '🛡️',
      title: 'Безопасный поход',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
    },
    {
      icon: '🏷️',
      title: 'Лояльные цены',
      description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.'
    }
  ];

  constructor(private messageService: MessageService) {
    setInterval(() => {
      this.currentDate = new Date();
    }, 1000);

    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }

  public get messages(): Message[] {
    return this.messageService.messages;
  }

 public showMessage(type: MessageType): void {
  const texts = {
    [MessageType.Success]: 'Направления получены',
    [MessageType.Info]: 'Информация получена',
    [MessageType.Warn]: 'Внимание!',
    [MessageType.Error]: 'Материалы недоступны'
  };

  switch (type) {
    case MessageType.Success:
      this.messageService.showSuccess(texts[type]);
      break;

    case MessageType.Info:
      this.messageService.showInfo(texts[type]);
      break;

    case MessageType.Warn:
      this.messageService.showWarn(texts[type]);
      break;

    case MessageType.Error:
      this.messageService.showError(texts[type]);
      break;
  }
}

  public closeMessage(id: number): void {
    this.messageService.closeMessage(id);
  }

  public readonly MessageType = MessageType;
}
