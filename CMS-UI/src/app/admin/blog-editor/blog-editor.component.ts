import { Component, OnInit, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Editor from '@toast-ui/editor';

@Component({
  selector: 'app-blog-editor',
  standalone: false,
  templateUrl: './blog-editor.component.html',
})
export class BlogEditorComponent implements OnInit, AfterViewInit {
  articleForm: FormGroup;
  isEditMode = false;
  editor!: any;

  constructor(private fb: FormBuilder) {
    this.articleForm = this.fb.group({
      title: ['', Validators.required],
      slug: ['', Validators.required],
      contentMarkdown: [''], // This will be populated by the editor
      // ... other form controls
    });
  }

  ngOnInit(): void {
    // If in edit mode, you'd fetch the article data and patch the form
    // this.articleForm.patchValue(articleData);
  }

  ngAfterViewInit(): void {
    // Initialize the Toast UI Editor
    this.editor = new Editor({
      el: document.querySelector('#editor')!,
      height: '500px',
      initialEditType: 'markdown',
      previewStyle: 'vertical', // Enables the side-by-side live preview!
    });
  }

  generateSlug(): void {
    const title = this.articleForm.get('title')?.value;
    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')  // Remove special characters
      .replace(/\s+/g, '-')          // Replace spaces with hyphens
      .replace(/-+/g, '-');           // Replace multiple hyphens with a single one
    this.articleForm.get('slug')?.setValue(slug);
  }

  onSubmit(): void {
    if (this.articleForm.invalid) {
      return;
    }
    // Get markdown content from the editor before submitting
    const markdownContent = this.editor.getMarkdown();
    this.articleForm.get('contentMarkdown')?.setValue(markdownContent);

    console.log('Submitting form:', this.articleForm.value);
    // this.blogService.createArticle(this.articleForm.value).subscribe(...);
  }
}