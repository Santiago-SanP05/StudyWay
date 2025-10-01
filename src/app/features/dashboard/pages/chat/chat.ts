import { Component, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AssistantService } from '../../../../core/services/moduleAssistant/assistant';
import { NavbarChat } from '../../components/navbar-chat/navbar-chat'
import { MarkdownModule } from 'ngx-markdown'; // 👈 aquí


interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    NavbarChat,
    MarkdownModule
  ],
  templateUrl: './chat.html'
})
export class Chat implements AfterViewChecked {
  userMessage: string = '';
  messages: ChatMessage[] = [];

  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

  constructor(private assistantService: AssistantService) { }

  ngOnInit() {
    const savedMessages = localStorage.getItem('chatMessages');
    if (savedMessages) {
      this.messages = JSON.parse(savedMessages);
    }
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  private scrollToBottom(): void {
    try {
      this.scrollContainer.nativeElement.scrollTop =
        this.scrollContainer.nativeElement.scrollHeight;
    } catch (err) {
      console.error('Error en scroll:', err);
    }
  }

  clearChat() {
    localStorage.removeItem('chatMessages');
    this.messages = [];
  }

  private saveMessagesToLocalStorage() {
    localStorage.setItem('chatMessages', JSON.stringify(this.messages));
  }

  sendMessage() {
    if (!this.userMessage.trim()) return;

    this.messages.push({ role: 'user', content: this.userMessage });
    this.saveMessagesToLocalStorage();

    const messageToSend = this.userMessage;
    this.userMessage = '';

    // 👉 mensaje temporal de "cargando..."
    const loadingMsg: ChatMessage = { role: 'assistant', content: 'loading' };
    this.messages.push(loadingMsg);
    this.saveMessagesToLocalStorage();

    this.assistantService.sendMessage(messageToSend).subscribe({
      next: (res) => {
        this.messages = this.messages.filter((msg) => msg !== loadingMsg);
        const reply = res?.choices?.[0]?.message?.content || 'Sin respuesta';
        this.messages.push({ role: 'assistant', content: reply });
        this.saveMessagesToLocalStorage();
      },
      error: (err) => {
        console.error('Error API:', err);
        this.messages = this.messages.filter((msg) => msg !== loadingMsg);
        this.messages.push({
          role: 'assistant',
          content: 'Ocurrió un error al consultar el asistente.'
        });
        this.saveMessagesToLocalStorage();
      }
    });
  }
}
