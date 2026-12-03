import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appRestrictInput]',
})
export class RestrictInput {
  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    if (event.ctrlKey || event.metaKey) return; // allow Ctrl / Cmd shortcuts

    const inputValid = /^[a-zA-Z0-9@!.,\-_]$/.test(event.key);
    const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];

    console.log(event.key, inputValid);

    if (!inputValid && !allowedKeys.includes(event.key)) {
      event.preventDefault();
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent) {
    event.preventDefault(); // prevent pasting

    const pastedText = event.clipboardData?.getData('text') || '';
    const formattedText = pastedText.replace(/[^a-zA-Z0-9@!.,\-_]/g, '');

    //insert the formatted text where the cursor is
    const input = event.target as HTMLInputElement;
    const start = input.selectionStart ?? 0;
    const end = input.selectionEnd ?? 0;
    input.value = input.value.slice(0, start) + formattedText + input.value.slice(end);
    input.setSelectionRange(start + formattedText.length, start + formattedText.length); // move cursor at the end of the pasted text

    input.dispatchEvent(new Event('input')); // trigger input event on the input field
  }
}
