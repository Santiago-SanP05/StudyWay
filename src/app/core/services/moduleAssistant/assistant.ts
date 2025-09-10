import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AssistantService {

  private apiUrl = 'https://api.corp.geai.globant.com/chat';

  private apiToken = 'default_lQkKsZsr6ohzwifLV0iOjtOhCXoIgW7hUhhDja5Fbc4KtTMY83oCxAFpoBXQhKZu2LKq2bqOwYszfP6WbGdavA';

  constructor(private http: HttpClient) {}

  /**
   * Envía un mensaje al asistente con el formato esperado por la API
   * @param message El texto del usuario
   */
  sendMessage(message: string): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.apiToken}`
    });

    const body = {
      model: 'saia:assistant:Manu',
      messages: [
        {
          role: 'user',
          content: message
        }
      ],
      temperature: 1,
      stream: false
    };

    return this.http.post<any>(this.apiUrl, body, { headers });
  }
}
