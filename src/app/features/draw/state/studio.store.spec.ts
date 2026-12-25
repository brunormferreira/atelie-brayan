import { TestBed } from '@angular/core/testing';
import { STAMPS, Stroke } from '../models/drawing';
import { StudioStore } from './studio.store';

function stroke(id: string): Stroke {
  return {
    id,
    tool: 'brush',
    color: '#ff5d6c',
    width: 0.02,
    points: [{ x: 0.2, y: 0.3 }],
  };
}

describe('StudioStore', () => {
  let store: StudioStore;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [StudioStore] });
    store = TestBed.inject(StudioStore);
  });

  it('adds strokes and supports undo/redo', () => {
    store.addStroke(stroke('one'));
    store.addStroke(stroke('two'));

    expect(store.strokes().length).toBe(2);
    expect(store.canUndo()).toBe(true);

    expect(store.undo()).toBe(true);
    expect(store.strokes().length).toBe(1);
    expect(store.canRedo()).toBe(true);

    expect(store.redo()).toBe(true);
    expect(store.strokes().length).toBe(2);
  });

  it('makes clearing undoable', () => {
    store.addStroke(stroke('one'));

    expect(store.clear()).toBe(true);
    expect(store.strokes().length).toBe(0);

    expect(store.undo()).toBe(true);
    expect(store.strokes().length).toBe(1);
  });

  it('switches back to the brush when a color is picked', () => {
    store.setTool('eraser');
    expect(store.tool()).toBe('eraser');

    store.setColor('#4d9bff');

    expect(store.tool()).toBe('brush');
    expect(store.color()).toBe('#4d9bff');
  });

  it('keeps the stamp tool when a color is picked', () => {
    store.setTool('stamp');
    store.setColor('#4d9bff');

    expect(store.tool()).toBe('stamp');
  });

  it('restores a persisted draft', async () => {
    store.addStroke(stroke('saved'));
    TestBed.tick();

    // Autosave is debounced, so give the writer a moment to flush.
    await new Promise((resolve) => setTimeout(resolve, 300));

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [StudioStore] });

    const restored = TestBed.inject(StudioStore);
    expect(restored.strokes().length).toBe(1);
  });

  it('returns false for empty undo, redo and clear', () => {
    expect(store.undo()).toBe(false);
    expect(store.redo()).toBe(false);
    expect(store.clear()).toBe(false);
    expect(store.hasArtwork()).toBe(false);
  });

  it('clears the redo stack when a new stroke is added', () => {
    store.addStroke(stroke('one'));
    store.addStroke(stroke('two'));
    expect(store.undo()).toBe(true);
    expect(store.canRedo()).toBe(true);

    store.addStroke(stroke('three'));

    expect(store.canRedo()).toBe(false);
    expect(store.redo()).toBe(false);
    expect(store.strokes().map((item) => item.id)).toEqual(['one', 'three']);
  });

  it('keeps at most 240 strokes and discards the oldest ones', () => {
    for (let index = 0; index < 245; index += 1) {
      store.addStroke(stroke(`stroke-${index}`));
    }

    expect(store.strokes()).toHaveLength(240);
    expect(store.strokes()[0].id).toBe('stroke-5');
    expect(store.strokes().at(-1)?.id).toBe('stroke-244');
  });

  it('opens the stamp picker and stores the chosen stamp', () => {
    store.setTool('stamp');
    expect(store.stampPickerOpen()).toBe(true);

    store.toggleStampPicker();
    expect(store.stampPickerOpen()).toBe(false);

    const chosen = STAMPS[2];
    store.setStamp(chosen);

    expect(store.stamp()).toEqual(chosen);
    expect(store.tool()).toBe('stamp');
    expect(store.stampPickerOpen()).toBe(false);
  });

  it('ignores malformed strokes in a persisted draft', () => {
    TestBed.resetTestingModule();
    localStorage.setItem(
      'pinta-brayan:v1:studio:draft',
      JSON.stringify([
        stroke('valid'),
        { ...stroke('bad-point'), points: [{ x: 'zero', y: 1 }] },
        null,
      ]),
    );

    TestBed.configureTestingModule({ providers: [StudioStore] });

    const restored = TestBed.inject(StudioStore);
    expect(restored.strokes().map((item) => item.id)).toEqual(['valid']);
  });
});
