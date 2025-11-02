import { Component, Input } from '@angular/core';
import { MarkdownComponent } from 'ngx-markdown';

@Component({
  selector: 'app-markdown-view',
  standalone: true,
  imports: [MarkdownComponent],
  templateUrl: './markdown-view.component.html',
  styleUrl: './markdown-view.component.scss'
})
export class MarkdownViewComponent {
  @Input() content: string = '';
}