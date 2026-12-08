import { html } from '@nestjs/mail';

export function verifyEmailMessage(url: string) {
  return html`<p>Confirm the email address for your Flashcard account.</p>
    <p><a href="${url}">Confirm my address</a></p>
    <p>This link expires in 24 hours. If you didn't request it, ignore this email.</p>`;
}
