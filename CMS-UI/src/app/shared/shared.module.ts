import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MarkdownEditorComponent } from './markdown-editor/markdown-editor.component';
import { ModalComponent } from './modal/modal.component';
import { PaginatorComponent } from './paginator/paginator.component';
import { NotificationComponent } from './notification/notification.component';
import { ConfirmDialogComponent } from './confirm-dialog/confirm-dialog.component';

@NgModule({
  declarations: [
    MarkdownEditorComponent,
    ModalComponent,
    PaginatorComponent,
    NotificationComponent,
    ConfirmDialogComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    MarkdownEditorComponent,
    ModalComponent,
    PaginatorComponent,
    NotificationComponent,
    ConfirmDialogComponent
  ]
})
export class SharedModule { }