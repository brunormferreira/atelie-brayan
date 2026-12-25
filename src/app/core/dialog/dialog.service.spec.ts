import { TestBed } from '@angular/core/testing';
import { DialogService } from './dialog.service';

describe('DialogService', () => {
  let service: DialogService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DialogService);
  });

  it('shows a confirmation and resolves it when answered', async () => {
    const options = {
      title: 'Apagar o quadro?',
      message: 'Agora não dá mais para voltar.',
      confirmLabel: 'Apagar',
      cancelLabel: 'Continuar',
      danger: true,
    };

    const pending = service.confirm(options);
    expect(service.request()).toEqual(options);

    service.resolve(true);
    await expect(pending).resolves.toBe(true);
    expect(service.request()).toBeNull();
  });

  it('resolves a superseded confirmation as cancelled', async () => {
    const first = service.confirm({ title: 'Primeira', message: '...' });
    const second = service.confirm({ title: 'Segunda', message: '...' });

    await expect(first).resolves.toBe(false);
    expect(service.request()?.title).toBe('Segunda');

    service.resolve(false);
    await expect(second).resolves.toBe(false);
    expect(service.request()).toBeNull();
  });

  it('ignores a late answer when no dialog is open', () => {
    expect(() => service.resolve(true)).not.toThrow();
    expect(service.request()).toBeNull();
  });
});
