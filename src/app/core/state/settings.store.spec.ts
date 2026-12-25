import { TestBed } from '@angular/core/testing';
import { SettingsStore } from './settings.store';

const SOUND_KEY = 'pinta-brayan:v1:settings:sound';

describe('SettingsStore', () => {
  let store: SettingsStore;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    store = TestBed.inject(SettingsStore);
  });

  it('starts with sound on and the parents panel closed', () => {
    expect(store.soundEnabled()).toBe(true);
    expect(store.soundLabel()).toBe('Som ligado');
    expect(store.parentsOpen()).toBe(false);
  });

  it('toggles sound, persists it and updates the label', () => {
    expect(store.toggleSound()).toBe(false);
    expect(store.soundLabel()).toBe('Som desligado');
    expect(localStorage.getItem(SOUND_KEY)).toBe('false');

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});

    const restored = TestBed.inject(SettingsStore);
    expect(restored.soundEnabled()).toBe(false);

    expect(restored.toggleSound()).toBe(true);
    expect(localStorage.getItem(SOUND_KEY)).toBe('true');
  });

  it('falls back to sound on when the stored value is not a boolean', () => {
    localStorage.setItem(SOUND_KEY, '"desligado"');

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});

    expect(TestBed.inject(SettingsStore).soundEnabled()).toBe(true);
  });

  it('opens and closes the parents panel', () => {
    store.openParents();
    expect(store.parentsOpen()).toBe(true);

    store.closeParents();
    expect(store.parentsOpen()).toBe(false);
  });
});
