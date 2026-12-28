import { TestBed } from '@angular/core/testing';
import { SettingsStore } from '../state/settings.store';
import { SpeechService } from './speech.service';

class FakeUtterance {
  text: string;
  lang = '';
  rate = 1;
  pitch = 1;
  voice: { lang: string } | null = null;

  constructor(text: string) {
    this.text = text;
  }
}

describe('SpeechService', () => {
  let service: SpeechService;
  let settings: SettingsStore;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(SpeechService);
    settings = TestBed.inject(SettingsStore);
  });

  afterEach(() => {
    delete (window as unknown as Record<string, unknown>)['speechSynthesis'];
    delete (window as unknown as Record<string, unknown>)['SpeechSynthesisUtterance'];
    localStorage.clear();
  });

  function installSpeech(options: { voices?: { lang: string }[]; fail?: boolean } = {}) {
    const cancel = vi.fn();
    const speak = vi.fn<(utterance: FakeUtterance) => void>(() => {
      if (options.fail) {
        throw new Error('sem voz');
      }
    });
    const getVoices = vi.fn(() => options.voices ?? []);
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: { cancel, speak, getVoices },
    });
    Object.defineProperty(window, 'SpeechSynthesisUtterance', {
      configurable: true,
      value: FakeUtterance,
    });
    return { cancel, speak, getVoices };
  }

  it('fica em silêncio quando a API não existe', () => {
    expect(service.supported).toBe(false);
    expect(service.speak('Olhe a sequência.')).toBe(false);
    expect(() => service.cancel()).not.toThrow();
  });

  it('fala em português com voz pt-BR preferida e cancela a fala anterior', () => {
    const synth = installSpeech({
      voices: [{ lang: 'en-US' }, { lang: 'pt-PT' }, { lang: 'pt-BR' }, { lang: 'pt-BR' }],
    });

    expect(service.supported).toBe(true);
    expect(service.speak('  Olhe a sequência.  ')).toBe(true);
    expect(synth.cancel).toHaveBeenCalledOnce();
    expect(synth.speak).toHaveBeenCalledOnce();

    const utterance = synth.speak.mock.calls[0]![0] as FakeUtterance;
    expect(utterance).toBeInstanceOf(FakeUtterance);
    expect(utterance.text).toBe('Olhe a sequência.');
    expect(utterance.lang).toBe('pt-BR');
    expect(utterance.rate).toBe(0.9);
    expect(utterance.voice).toEqual({ lang: 'pt-BR' });
  });

  it('usa qualquer voz em português quando não há pt-BR', () => {
    const synth = installSpeech({ voices: [{ lang: 'en-US' }, { lang: 'pt-PT' }] });
    expect(service.speak('Toque no igual.')).toBe(true);
    const utterance = synth.speak.mock.calls[0]![0] as FakeUtterance;
    expect(utterance.voice).toEqual({ lang: 'pt-PT' });
  });

  it('não fala com som desligado, texto vazio ou erro do navegador', () => {
    const synth = installSpeech();

    expect(service.speak('   ')).toBe(false);
    expect(synth.speak).not.toHaveBeenCalled();

    settings.toggleSound();
    expect(service.speak('Olhe a sequência.')).toBe(false);
    expect(synth.speak).not.toHaveBeenCalled();

    settings.toggleSound();
    installSpeech({ fail: true });
    expect(service.speak('Olhe a sequência.')).toBe(false);
  });
});
