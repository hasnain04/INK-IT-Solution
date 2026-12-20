import { useEffect, useState } from 'react';

const EDITABLE =
'input:not([type="checkbox"]):not([type="radio"]):not([type="file"]):not([type="button"]):not([type="submit"]), textarea, select';

function isEditable(target: EventTarget | null) {
  return target instanceof HTMLElement && (target.matches(EDITABLE) || target.isContentEditable);
}

/**
 * True while a text field has focus. On phones the on-screen keyboard pushes
 * fixed bottom UI (tab bar, floating assistant button) up over the field being
 * typed in, so those elements step aside while this is true.
 */
export function useEditingFocus() {
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const onFocusIn = (event: FocusEvent) => setEditing(isEditable(event.target));
    // Focus may move straight to another field; check after it settles.
    const onFocusOut = () => window.setTimeout(() => setEditing(isEditable(document.activeElement)), 0);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  return editing;
}