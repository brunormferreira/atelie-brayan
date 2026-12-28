import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AudioService } from '../../../core/audio/audio.service';
import { findActivity, SortChallenge } from '../data/activities';
import { SortBoard } from './sort-board';

function sortChallenge(id: string): SortChallenge {
  const found = findActivity('classificar')?.challenges.find((item) => item.id === id);
  if (!found || !('bins' in found)) {
    throw new Error(`Desafio de classificar "${id}" não encontrado`);
  }
  return found;
}

function pointerEvent(type: string, x: number, y: number): Event {
  const event = new Event(type, { bubbles: true, cancelable: true });
  Object.defineProperties(event, {
    clientX: { value: x },
    clientY: { value: y },
    pointerId: { value: 1 },
    pointerType: { value: 'mouse' },
    button: { value: 0 },
  });
  return event;
}

describe('SortBoard', () => {
  let fixture: ComponentFixture<SortBoard>;
  let audio: { play: ReturnType<typeof vi.fn> };
  let elementFromPoint: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    audio = { play: vi.fn() };
    elementFromPoint = vi.fn();
    Object.defineProperty(document, 'elementFromPoint', {
      configurable: true,
      value: elementFromPoint,
    });

    await TestBed.configureTestingModule({
      imports: [SortBoard],
      providers: [{ provide: AudioService, useValue: audio }],
    }).compileComponents();

    fixture = TestBed.createComponent(SortBoard);
    fixture.componentRef.setInput('challenge', sortChallenge('cores'));
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture?.destroy();
    delete (document as unknown as Record<string, unknown>)['elementFromPoint'];
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  function button(name: string): HTMLButtonElement | null {
    return fixture.nativeElement.querySelector(`button[aria-label="${name}"]`);
  }

  function requireButton(name: string): HTMLButtonElement {
    const found = button(name);
    if (!found) {
      throw new Error(`Botão "${name}" não encontrado`);
    }
    return found;
  }

  function status(): string {
    return fixture.nativeElement.querySelector('.sort__status')?.textContent?.trim() ?? '';
  }

  function itemLabels(): string[] {
    return Array.from(
      fixture.nativeElement.querySelectorAll('.sort-item') as NodeListOf<HTMLButtonElement>,
    ).map((item) => item.getAttribute('aria-label') ?? '');
  }

  it('mostra os itens na bandeja e os potes com seus nomes', () => {
    expect(itemLabels()).toEqual(['Maçã', 'Peixinho', 'Sol', 'Coração', 'Baleia', 'Estrela']);
    const bins = Array.from(
      fixture.nativeElement.querySelectorAll('.sort-bin') as NodeListOf<HTMLButtonElement>,
    );
    expect(bins.map((bin) => bin.getAttribute('aria-label'))).toEqual([
      'Pote Vermelho',
      'Pote Azul',
      'Pote Amarelo',
    ]);
    expect(status()).toContain('Toque em uma coisa');
    expect(fixture.nativeElement.querySelector('.sort-item--small')).toBeNull();
  });

  it('seleciona, desmarca e trata o pote errado com calma', () => {
    vi.useFakeTimers();
    const solved = vi.fn();
    fixture.componentInstance.solved.subscribe(solved);

    const maca = requireButton('Maçã');
    expect(requireButton('Pote Azul')).toBeTruthy();

    requireButton('Pote Azul').click();
    fixture.detectChanges();
    expect(status()).toContain('Primeiro toque em uma coisa');

    maca.click();
    fixture.detectChanges();
    expect(maca.getAttribute('aria-pressed')).toBe('true');
    expect(maca.classList.contains('sort-item--selected')).toBe(true);
    expect(status()).toContain('Onde vai maçã?');

    maca.click();
    fixture.detectChanges();
    expect(maca.getAttribute('aria-pressed')).toBe('false');

    maca.click();
    requireButton('Pote Azul').click();
    fixture.detectChanges();
    expect(status()).toContain('Quase! Esse não é o pote certo');
    expect(maca.classList.contains('sort-item--wrong')).toBe(true);
    expect(maca.isConnected).toBe(true);
    expect(maca.disabled).toBe(false);
    expect(requireButton('Pote Azul').classList.contains('sort-bin--wrong')).toBe(true);
    expect(audio.play).toHaveBeenLastCalledWith('tap');
    expect(solved).not.toHaveBeenCalled();

    vi.advanceTimersByTime(700);
    fixture.detectChanges();
    expect(requireButton('Maçã').classList.contains('sort-item--wrong')).toBe(false);
    expect(requireButton('Pote Azul').classList.contains('sort-bin--wrong')).toBe(false);

    requireButton('Maçã').click();
    requireButton('Pote Vermelho').click();
    fixture.detectChanges();
    expect(button('Maçã')).toBeNull();
    expect(requireButton('Pote Vermelho').textContent).toContain('🍎');
    expect(status()).toBe('Tudo certo! Maçã está no pote Vermelho.');
    expect(audio.play).toHaveBeenLastCalledWith('fill', { step: 0 });
    expect(solved).not.toHaveBeenCalled();
  });

  it('avisa quando todos os itens estão guardados', () => {
    const solved = vi.fn();
    fixture.componentInstance.solved.subscribe(solved);
    const moves: readonly (readonly [string, string])[] = [
      ['Maçã', 'Pote Vermelho'],
      ['Peixinho', 'Pote Azul'],
      ['Sol', 'Pote Amarelo'],
      ['Coração', 'Pote Vermelho'],
      ['Baleia', 'Pote Azul'],
      ['Estrela', 'Pote Amarelo'],
    ];

    for (const [item, bin] of moves.slice(0, -1)) {
      requireButton(item).click();
      requireButton(bin).click();
      fixture.detectChanges();
      expect(solved).not.toHaveBeenCalled();
    }

    requireButton('Estrela').click();
    requireButton('Pote Amarelo').click();
    fixture.detectChanges();

    expect(solved).toHaveBeenCalledOnce();
    expect(status()).toBe('Você guardou tudo direitinho!');
    expect(itemLabels()).toEqual([]);
    expect(fixture.nativeElement.querySelector('.sort__tray-empty')?.textContent).toContain(
      'Tudo guardado!',
    );
    expect(audio.play).toHaveBeenLastCalledWith('fill', { step: 5 });
  });

  it('arrasta um item até o pote certo e ignora o clique que vem depois', () => {
    const solved = vi.fn();
    fixture.componentInstance.solved.subscribe(solved);
    const maca = requireButton('Maçã');
    const redBin = requireButton('Pote Vermelho');
    elementFromPoint.mockReturnValue(redBin);

    maca.dispatchEvent(pointerEvent('pointerdown', 40, 40));
    maca.dispatchEvent(pointerEvent('pointermove', 60, 120));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.sort__ghost')).not.toBeNull();
    expect(maca.classList.contains('sort-item--dragging')).toBe(true);

    elementFromPoint.mockReturnValue(redBin.querySelector('.sort-bin__pocket'));
    maca.dispatchEvent(pointerEvent('pointerup', 200, 260));
    fixture.detectChanges();

    expect(elementFromPoint).toHaveBeenCalledWith(200, 260);
    expect(fixture.nativeElement.querySelector('.sort__ghost')).toBeNull();
    expect(button('Maçã')).toBeNull();
    expect(redBin.textContent).toContain('🍎');
    expect(solved).not.toHaveBeenCalled();

    // A click emitted by the browser right after the drop must not select anything.
    maca.click();
    fixture.detectChanges();
    expect(itemLabels()).not.toContain('Maçã');
  });

  it('devolve o item com calma quando o arrasto termina fora dos potes', () => {
    const maca = requireButton('Maçã');
    elementFromPoint.mockReturnValue(null);

    maca.dispatchEvent(pointerEvent('pointerdown', 40, 40));
    maca.dispatchEvent(pointerEvent('pointermove', 60, 80));
    maca.dispatchEvent(pointerEvent('pointerup', 20, 20));
    fixture.detectChanges();

    expect(button('Maçã')).not.toBeNull();
    expect(status()).toContain('Solte em cima de um pote');
    expect(maca.getAttribute('aria-pressed')).toBe('true');

    // The click that follows the drop is suppressed; the next tap toggles normally.
    maca.click();
    fixture.detectChanges();
    expect(maca.getAttribute('aria-pressed')).toBe('true');

    maca.click();
    fixture.detectChanges();
    expect(maca.getAttribute('aria-pressed')).toBe('false');
  });

  it('destaca o pote sob o dedo durante o arrasto e cancela com segurança', () => {
    const maca = requireButton('Maçã');
    const blueBin = requireButton('Pote Azul');
    elementFromPoint.mockReturnValue(blueBin);

    maca.dispatchEvent(pointerEvent('pointerdown', 40, 40));
    maca.dispatchEvent(pointerEvent('pointermove', 80, 120));
    fixture.detectChanges();
    expect(blueBin.classList.contains('sort-bin--hover')).toBe(true);

    maca.dispatchEvent(pointerEvent('pointercancel', 80, 120));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.sort__ghost')).toBeNull();
    expect(blueBin.classList.contains('sort-bin--hover')).toBe(false);
    expect(button('Maçã')).not.toBeNull();
  });

  it('marca os itens grandes e pequenos no desafio de tamanho', () => {
    fixture = TestBed.createComponent(SortBoard);
    fixture.componentRef.setInput('challenge', sortChallenge('tamanhos'));
    fixture.detectChanges();

    const items = Array.from(
      fixture.nativeElement.querySelectorAll('.sort-item') as NodeListOf<HTMLButtonElement>,
    );
    expect(items).toHaveLength(6);
    expect(fixture.nativeElement.querySelectorAll('.sort-item--big')).toHaveLength(3);
    expect(fixture.nativeElement.querySelectorAll('.sort-item--small')).toHaveLength(3);
    expect(itemLabels()).toContain('Estrela grande');
    expect(itemLabels()).toContain('Coração pequeno');
    expect(requireButton('Pote Grandes')).toBeTruthy();
    expect(requireButton('Pote Pequenos')).toBeTruthy();
  });
});
