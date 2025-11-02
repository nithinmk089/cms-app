import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReleaseNoteService } from '../../core/services/release-note.service';
import { Observable } from 'rxjs';
import { ReleaseNote } from '../../core/models/release-note.model';
import { MarkdownViewComponent } from '../../shared/components/markdown-view/markdown-view.component';
import { ProductService } from '../../core/services/product.service';
import { ProductSimple } from '../../core/models/product.model';

@Component({
  selector: 'app-release-notes-feed',
  standalone: true,
  imports: [CommonModule, MarkdownViewComponent],
  templateUrl: './release-notes-feed.component.html',
  styleUrl: './release-notes-feed.component.scss'
})
export class ReleaseNotesFeedComponent implements OnInit {
  private releaseNoteService = inject(ReleaseNoteService);

  notes$!: Observable<ReleaseNote[]>;

  ngOnInit(): void {
    this.notes$ = this.releaseNoteService.getAllPublishedNotes();
  }
}