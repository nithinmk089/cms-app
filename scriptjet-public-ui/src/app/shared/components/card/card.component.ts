import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [RouterLink, NgIf],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  @Input() linkUrl: string | any[] | null | undefined;
  @Input() imageUrl: string | undefined;
  @Input() title: string = 'Card Title';
  @Input() description: string | undefined;
}