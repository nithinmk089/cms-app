import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface ContactFormPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private api = inject(ApiService);

  submitForm(payload: ContactFormPayload): Observable<any> {
    return this.api.post('/PublicData/contact', payload);
  }
}