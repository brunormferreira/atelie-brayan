import { TestBed } from '@angular/core/testing';
import { Stroke } from '../models/drawing';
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
});
