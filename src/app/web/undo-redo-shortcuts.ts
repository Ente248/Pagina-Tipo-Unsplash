import { UndoRedoManager } from '../../shared/structures/stack.ts';

export type UndoRedoShortcutOptions<T> = {
    history: UndoRedoManager<T>;
    getState: () => T;
    applyState: (state: T) => void;
};

function isEditableTarget(target: EventTarget | null): boolean {
    if (!(target instanceof HTMLElement)) return false;
    return (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
    );
}

/** Registra Ctrl+Z / Ctrl+Y (y Cmd en macOS) para deshacer y rehacer estado en la UI. */
export function bindUndoRedoShortcuts<T>(
    options: UndoRedoShortcutOptions<T>,
): () => void {
    if (typeof document === 'undefined') return () => { };

    const onKeyDown = (event: KeyboardEvent) => {
        if (isEditableTarget(event.target)) return;

        const hasModifier = event.ctrlKey || event.metaKey;
        if (!hasModifier) return;

        const key = event.key.toLowerCase();

        if (key === 'z' && !event.shiftKey) {
            const previous = options.history.undo(options.getState());
            if (previous !== undefined) {
                event.preventDefault();
                options.applyState(previous);
            }
            return;
        }

        if (key === 'y' || (key === 'z' && event.shiftKey)) {
            const next = options.history.redo(options.getState());
            if (next !== undefined) {
                event.preventDefault();
                options.applyState(next);
            }
        }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
}