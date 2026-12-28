import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AudioService } from '../../../core/audio/audio.service';
import { findActivity, SequenceChallenge } from '../data/activities';
import { SequenceBoard } from './sequence-board';

function sequenceChallenge(id: string): SequenceChallenge {
  const found = findActivity('sequencias')?.challenges.find(
    (item): item is SequenceChallenge => item.id === id && 'kind' in item,
  );
  if (!found) {
    throw new Error(`Desafio de sequências "${id}" não encontrado`);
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

describe('SequenceBoard', () => {
  let fixture: ComponentFixture<SequenceBoard>;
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
      imports: [SequenceBoard],
      providers: [{ provide: AudioService, useValue: audio }],
    }).compileComponents();
  });

  afterEach(() => {
    fixture?.destroy();
    delete (document as unknown as Record<string, unknown>)['elementFromPoint'];
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  function mount(id: string): void {
    fixture = TestBed.createComponent(SequenceBoard);
    fixture.componentRef.setInput('challenge', sequenceChallenge(id));
    fixture.detectChanges();
  }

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
    return fixture.nativeElement.querySelector('.seq__status')?.textContent?.trim() ?? '';
  }

  it('completa a sequência de frutas tocando direto na opção e erra com calma', () => {
    vi.useFakeTimers();
    mount('padrao');
    const solved = vi.fn();
    fixture.componentInstance.solved.subscribe(solved);

    const tokens = fixture.nativeElement.querySelectorAll('.seq__token');
    expect(
      Array.from(tokens as NodeListOf<HTMLElement>).map((item) => item.textContent?.trim()),
    ).toEqual(['🍎', '🍌', '🍎', '🍌']);
    expect(status()).toContain('Toque na fruta que vem depois');
    expect(button('Maçã')).toBeTruthy();
    expect(button('Banana')).toBeTruthy();
    expect(button('Número 1')).toBeNull();

    const slot = fixture.nativeElement.querySelector('.seq__slot') as HTMLElement;
    expect(slot.getAttribute('role')).toBe('img');
    expect(slot.getAttribute('aria-label')).toBe('Espaço vazio: o que vem depois?');

    requireButton('Banana').click();
    fixture.detectChanges();
    expect(status()).toBe('Quase! Olha: maçã, banana, maçã, banana.');
    expect(requireButton('Banana').classList.contains('seq__option--wrong')).toBe(true);
    expect(slot.classList.contains('seq__slot--wrong')).toBe(true);
    expect(fixture.nativeElement.querySelectorAll('.seq__token--tail')).toHaveLength(2);
    expect(requireButton('Banana').disabled).toBe(false);
    expect(requireButton('Banana').getAttribute('aria-pressed')).toBeNull();
    expect(solved).not.toHaveBeenCalled();
    expect(audio.play).toHaveBeenLastCalledWith('tap');

    vi.advanceTimersByTime(700);
    fixture.detectChanges();
    expect(requireButton('Banana').classList.contains('seq__option--wrong')).toBe(false);
    expect(slot.classList.contains('seq__slot--wrong')).toBe(false);
    expect(fixture.nativeElement.querySelectorAll('.seq__token--tail')).toHaveLength(2);

    requireButton('Banana').click();
    fixture.detectChanges();
    expect(status()).toBe('Quase! Olha a dica e tente de novo.');
    expect(requireButton('Maçã').classList.contains('seq__option--hint')).toBe(true);
    expect(requireButton('Banana').classList.contains('seq__option--hint')).toBe(false);

    requireButton('Maçã').click();
    fixture.detectChanges();

    expect(solved).toHaveBeenCalledOnce();
    expect(slot.classList.contains('seq__slot--filled')).toBe(true);
    expect(slot.textContent?.trim()).toBe('🍎');
    expect(slot.getAttribute('aria-label')).toBe('Espaço preenchido com maçã');
    expect(requireButton('Maçã').disabled).toBe(true);
    expect(requireButton('Banana').disabled).toBe(true);
    expect(status()).toBe('Isso! A sequência ficou completa.');
    expect(audio.play).toHaveBeenLastCalledWith('fill', { step: 0 });
  });

  it('arrasta a fruta certa até o espaço vazio da sequência', () => {
    mount('padrao');
    const solved = vi.fn();
    fixture.componentInstance.solved.subscribe(solved);
    const token = requireButton('Banana');
    const slot = fixture.nativeElement.querySelector('.seq__slot') as HTMLElement;
    elementFromPoint.mockReturnValue(slot);

    token.dispatchEvent(pointerEvent('pointerdown', 40, 40));
    token.dispatchEvent(pointerEvent('pointermove', 60, 70));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.seq__ghost')?.textContent?.trim()).toBe('🍌');
    expect(slot.classList.contains('seq__slot--hover')).toBe(true);
    expect(token.classList.contains('seq__option--dragging')).toBe(true);

    token.dispatchEvent(pointerEvent('pointerup', 100, 80));
    fixture.detectChanges();
    expect(elementFromPoint).toHaveBeenCalledWith(100, 80);
    expect(fixture.nativeElement.querySelector('.seq__ghost')).toBeNull();
    expect(solved).not.toHaveBeenCalled();
    expect(status()).toBe('Quase! Olha: maçã, banana, maçã, banana.');

    const right = requireButton('Maçã');
    right.dispatchEvent(pointerEvent('pointerdown', 40, 40));
    right.dispatchEvent(pointerEvent('pointermove', 60, 70));
    right.dispatchEvent(pointerEvent('pointerup', 100, 80));
    fixture.detectChanges();
    expect(solved).toHaveBeenCalledOnce();
    expect(slot.textContent?.trim()).toBe('🍎');
  });

  it('ordena as estrelas da menor para a maior e devolve a peça errada com calma', () => {
    vi.useFakeTimers();
    mount('tamanho');
    const solved = vi.fn();
    fixture.componentInstance.solved.subscribe(solved);

    expect(fixture.nativeElement.querySelectorAll('.seq__order-slot')).toHaveLength(3);
    expect(fixture.nativeElement.querySelectorAll('.seq__piece')).toHaveLength(3);
    expect(button('Estrela pequena')).toBeTruthy();
    expect(button('Estrela média')).toBeTruthy();
    expect(button('Estrela grande')).toBeTruthy();
    expect(status()).toContain('da menor para a maior');

    const smallSlot = requireButton('Lugar Menor vazio');
    smallSlot.click();
    fixture.detectChanges();
    expect(status()).toContain('Primeiro toque em uma estrela');

    requireButton('Estrela grande').click();
    smallSlot.click();
    fixture.detectChanges();
    expect(status()).toContain('Quase! Esse não é o lugar dessa estrela');
    expect(requireButton('Estrela grande').classList.contains('seq__piece--wrong')).toBe(true);
    expect(smallSlot.classList.contains('seq__order-slot--wrong')).toBe(true);
    expect(solved).not.toHaveBeenCalled();
    expect(audio.play).toHaveBeenLastCalledWith('tap');

    vi.advanceTimersByTime(700);
    fixture.detectChanges();
    expect(requireButton('Estrela grande').classList.contains('seq__piece--wrong')).toBe(false);

    requireButton('Estrela pequena').click();
    requireButton('Lugar Menor vazio').click();
    fixture.detectChanges();
    expect(status()).toContain('Estrela pequena no lugar certo');
    expect(button('Estrela pequena')).toBeNull();
    expect(requireButton('Lugar Menor: Estrela pequena').disabled).toBe(true);

    requireButton('Estrela média').click();
    requireButton('Lugar Médio vazio').click();
    requireButton('Estrela grande').click();
    requireButton('Lugar Maior vazio').click();
    fixture.detectChanges();

    expect(solved).toHaveBeenCalledOnce();
    expect(status()).toBe('Pequena, média e grande! Você ordenou tudo.');
    expect(remainingPieces()).toBe(0);
    expect(fixture.nativeElement.querySelector('.seq__tray-empty')?.textContent).toContain(
      'Em ordem!',
    );
    expect(audio.play).toHaveBeenLastCalledWith('fill', { step: 2 });
  });

  it('arrasta uma estrela até o lugar certo e ignora clique posterior ao arrasto', () => {
    mount('tamanho');
    const solved = vi.fn();
    fixture.componentInstance.solved.subscribe(solved);
    const big = requireButton('Estrela grande');
    const bigSlot = requireButton('Lugar Maior vazio');
    elementFromPoint.mockReturnValue(bigSlot);

    big.dispatchEvent(pointerEvent('pointerdown', 40, 40));
    big.dispatchEvent(pointerEvent('pointermove', 60, 90));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.seq__ghost')).not.toBeNull();
    expect(bigSlot.classList.contains('seq__order-slot--hover')).toBe(true);

    big.dispatchEvent(pointerEvent('pointerup', 200, 200));
    fixture.detectChanges();
    expect(button('Estrela grande')).toBeNull();
    expect(requireButton('Lugar Maior: Estrela grande')).toBeTruthy();
    expect(solved).not.toHaveBeenCalled();

    // The browser click right after the drop is swallowed, then clicking still works.
    const medium = requireButton('Estrela média');
    medium.click();
    fixture.detectChanges();
    expect(medium.getAttribute('aria-pressed')).toBe('false');
    medium.click();
    fixture.detectChanges();
    expect(medium.getAttribute('aria-pressed')).toBe('true');
    medium.click();
    fixture.detectChanges();
    expect(medium.getAttribute('aria-pressed')).toBe('false');

    // Dropping outside a slot returns the piece selected with a calm hint.
    elementFromPoint.mockReturnValue(null);
    medium.dispatchEvent(pointerEvent('pointerdown', 40, 40));
    medium.dispatchEvent(pointerEvent('pointermove', 60, 90));
    medium.dispatchEvent(pointerEvent('pointerup', 20, 20));
    fixture.detectChanges();
    expect(status()).toContain('Solte a estrela em um dos lugares');
    expect(medium.getAttribute('aria-pressed')).toBe('true');
  });

  it('escolhe o igual e depois o diferente em duas rodadas', () => {
    mount('igual-diferente');
    const solved = vi.fn();
    fixture.componentInstance.solved.subscribe(solved);

    expect(fixture.nativeElement.querySelector('.seq__reference-name')?.textContent).toContain(
      'Sapo',
    );
    expect(fixture.nativeElement.querySelector('.seq__round')?.textContent).toContain(
      'Rodada 1 de 2',
    );
    expect(status()).toBe('Toque no que é igual ao modelo.');

    requireButton('Porco').click();
    fixture.detectChanges();
    expect(status()).toBe('Quase! Olhe com calma e tente de novo.');
    expect(requireButton('Porco').classList.contains('seq__choice--wrong')).toBe(true);
    expect(solved).not.toHaveBeenCalled();
    expect(audio.play).toHaveBeenLastCalledWith('tap');

    requireButton('Sapo').click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.seq__round')?.textContent).toContain(
      'Rodada 2 de 2',
    );
    expect(fixture.nativeElement.querySelector('.seq__reference-name')?.textContent).toContain(
      'Cachorro',
    );
    expect(status()).toBe('Agora toque no que é diferente do modelo.');

    requireButton('Coelho').click();
    fixture.detectChanges();
    expect(status()).toContain('Quase!');
    expect(solved).not.toHaveBeenCalled();

    requireButton('Gato').click();
    fixture.detectChanges();
    expect(solved).toHaveBeenCalledOnce();
    expect(status()).toBe('Você conseguiu!');
    expect(audio.play).toHaveBeenLastCalledWith('fill', { step: 1 });
  });

  it('encontra o que está dentro da cesta e o que está fora da caixa', () => {
    mount('dentro-fora');
    const solved = vi.fn();
    fixture.componentInstance.solved.subscribe(solved);

    expect(fixture.nativeElement.querySelector('.seq__container')?.getAttribute('aria-label')).toBe(
      'Dentro de cesta',
    );
    expect(fixture.nativeElement.querySelector('.seq__outside')?.getAttribute('aria-label')).toBe(
      'Fora de cesta',
    );
    expect(status()).toBe('Toque no que está dentro da cesta.');

    requireButton('Bola').click();
    fixture.detectChanges();
    expect(status()).toContain('Quase!');
    expect(requireButton('Bola').classList.contains('seq__choice--wrong')).toBe(true);
    expect(solved).not.toHaveBeenCalled();

    requireButton('Ursinho').click();
    fixture.detectChanges();
    expect(status()).toBe('Agora toque no que está fora da caixa.');
    expect(fixture.nativeElement.querySelectorAll('.seq__choice')).toHaveLength(3);

    requireButton('Carrinho').click();
    fixture.detectChanges();
    expect(status()).toContain('Quase!');

    requireButton('Estrela').click();
    fixture.detectChanges();
    expect(solved).toHaveBeenCalledOnce();
    expect(status()).toBe('Você conseguiu!');
  });

  function remainingPieces(): number {
    return fixture.nativeElement.querySelectorAll('.seq__piece').length;
  }
});
