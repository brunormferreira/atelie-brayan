import { vi } from 'vitest';
import { focusableElements, focusInside, trapTabKey } from './focus';

describe('focus utilities', () => {
  let container: HTMLDivElement;
  let first: HTMLButtonElement;
  let last: HTMLButtonElement;
  let outside: HTMLButtonElement;

  beforeEach(() => {
    vi.spyOn(HTMLElement.prototype, 'getClientRects').mockReturnValue([
      { width: 44, height: 44 },
    ] as unknown as DOMRectList);

    container = document.createElement('div');
    container.tabIndex = -1;
    first = document.createElement('button');
    first.textContent = 'Primeiro';
    last = document.createElement('button');
    last.textContent = 'Último';
    const disabled = document.createElement('button');
    disabled.disabled = true;
    container.append(first, disabled, last);

    outside = document.createElement('button');
    outside.textContent = 'Fora';
    document.body.append(container, outside);
  });

  afterEach(() => {
    container.remove();
    outside.remove();
    vi.restoreAllMocks();
  });

  it('lists only visible, enabled focusable elements', () => {
    expect(focusableElements(container)).toEqual([first, last]);
    expect(focusableElements(null)).toEqual([]);
  });

  it('moves focus into the container or falls back to the container itself', () => {
    focusInside(container);
    expect(document.activeElement).toBe(first);

    container.replaceChildren();
    focusInside(container);
    expect(document.activeElement).toBe(container);
  });

  it('wraps Tab forward from the last element to the first', () => {
    last.focus();
    const event = new KeyboardEvent('keydown', { key: 'Tab', cancelable: true });

    trapTabKey(event, container);

    expect(event.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(first);
  });

  it('wraps Shift+Tab backward from the first element to the last', () => {
    first.focus();
    const event = new KeyboardEvent('keydown', {
      key: 'Tab',
      shiftKey: true,
      cancelable: true,
    });

    trapTabKey(event, container);

    expect(event.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(last);
  });

  it('pulls focus back when the active element is outside the container', () => {
    outside.focus();
    const event = new KeyboardEvent('keydown', { key: 'Tab', cancelable: true });

    trapTabKey(event, container);

    expect(event.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(first);
  });

  it('keeps focus in the container when there is nothing focusable inside', () => {
    container.replaceChildren();
    const event = new KeyboardEvent('keydown', { key: 'Tab', cancelable: true });

    trapTabKey(event, container);

    expect(event.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(container);
  });

  it('ignores other keys', () => {
    const event = new KeyboardEvent('keydown', { key: 'Escape', cancelable: true });

    trapTabKey(event, container);

    expect(event.defaultPrevented).toBe(false);
  });
});
