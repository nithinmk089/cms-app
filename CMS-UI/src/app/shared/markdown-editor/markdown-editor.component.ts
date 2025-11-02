import { Component, AfterViewInit, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import Editor from '@toast-ui/editor';

@Component({
  selector: 'app-markdown-editor',
  standalone: false,
  templateUrl: './markdown-editor.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MarkdownEditorComponent),
      multi: true
    }
  ]
})
export class MarkdownEditorComponent implements AfterViewInit, ControlValueAccessor {
  @Input() initialValue: string = '';
  editor: any;

  // This unique ID will allow multiple editors on the same page
  editorId = `editor-${Math.random().toString(36).substring(2, 9)}`;

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  ngAfterViewInit(): void {
    this.editor = new Editor({
      el: document.querySelector(`#${this.editorId}`)!,
      height: '400px',
      initialEditType: 'markdown',
      previewStyle: 'vertical',
      initialValue: this.initialValue || ' '
    });

    this.editor.on('change', () => {
      const markdown = this.editor.getMarkdown();
      this.onChange(markdown);
      this.onTouched();
    });
  }

  writeValue(value: any): void {
    if (this.editor && value) {
      this.editor.setMarkdown(value);
    } else if (value) {
      this.initialValue = value;
    }
  }

  registerOnChange(fn: any): void { this.onChange = fn; }
  registerOnTouched(fn: any): void { this.onTouched = fn; }
}