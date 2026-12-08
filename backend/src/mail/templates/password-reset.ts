import { html } from '@nestjs/mail';

export function passwordResetMessage(url: string) {
  return html`<p>Someone asked to reset the password for your Flashcard account.</p>
    <p><a href="${url}">Choose a new password</a></p>
    <p>
      The link works once, for an hour. If it wasn't you, ignore this email: your
      password stays as it is.
    </p>`;
}
