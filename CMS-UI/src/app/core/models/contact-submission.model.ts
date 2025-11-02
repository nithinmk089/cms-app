export interface ContactSubmission {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  submittedDate: string;
  createdDate: string;
  modifiedDate: string;
}