
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { sum, formatText } from './training';
import { Color } from '../enums/Color';
import { Collection } from '../collection';
import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { MessageService } from './services/message.service';
import { MessageType } from '../enums/MessageType';
import { Message } from './message';
import { LocalStorageService } from './services/local-storage.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule, DatePipe, NgTemplateOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})

export class AppComponent {
  public currentDate = new Date();
  // 16-я домашка
  public result = sum(5, 10);
  public message = formatText('hello', 'uppercase');

  // 17-я и 18-я домашки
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

  public namesCollection = new Collection<string>([
    'Аиша',
    'Амина',
    'Фатима'
  ]);

  public numbersCollection = new Collection<number>([
    10,
    20,
    30
  ]);

  // Конструктор
constructor(
  private messageService: MessageService,
  private storageService: LocalStorageService
) {
 
  setInterval(() => {
    this.currentDate = new Date();
  }, 1000);

  setTimeout(() => {
    this.isLoading = false;
  }, 2000);
}
  // Методы
  
  // Методы
  public testCollections(): void {
    console.log(this.namesCollection.getAll());
    console.log(this.namesCollection.getItem(0));

    console.log(this.numbersCollection.getAll());
    console.log(this.numbersCollection.getItem(1));

    this.namesCollection.replaceItem(0, 'Мария');
    this.numbersCollection.deleteItem(0);

    console.log(this.namesCollection.getAll());
    console.log(this.numbersCollection.getAll());

    this.namesCollection.clear();
    this.numbersCollection.clear();
  }

  public isPrimaryColor(color: Color): boolean {
    return color === Color.Red ||
      color === Color.Green ||
      color === Color.Blue;
  }

  private saveLastVisitDate(): void {
    this.storageService.setItem(
      'lastVisitDate',
      new Date().toISOString()
    );
  }

  private saveVisitCount(): void {
    const count = this.storageService.getItem<number>('visitCount') ?? 0;
    this.storageService.setItem('visitCount', count + 1);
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

    this.messageService.addMessage(texts[type], type);
  }

  public closeMessage(id: number): void {
    this.messageService.closeMessage(id);
  }

  public readonly MessageType = MessageType;

}
