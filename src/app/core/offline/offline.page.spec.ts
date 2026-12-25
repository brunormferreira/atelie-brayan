import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { OfflinePage } from './offline.page';

describe('OfflinePage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfflinePage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('shows the mascot, offline copy and a retry action', () => {
    const fixture = TestBed.createComponent(OfflinePage);
    window.dispatchEvent(new Event('offline'));
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h1')?.textContent).toContain('a internet deu uma pausa');
    expect(element.querySelector('app-mascot svg')).toBeTruthy();
    expect(element.querySelector('.offline__status')?.textContent).toContain(
      'Assim que a internet',
    );

    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    element.querySelector<HTMLButtonElement>('.offline__retry')?.click();
    expect(navigate).toHaveBeenCalledWith('/');
    window.dispatchEvent(new Event('online'));
  });

  it('updates the message when the connection returns', () => {
    const fixture = TestBed.createComponent(OfflinePage);
    fixture.detectChanges();
    const status = () => fixture.nativeElement.querySelector('.offline__status') as HTMLElement;

    window.dispatchEvent(new Event('online'));
    fixture.detectChanges();
    expect(status().textContent).toContain('A conexão voltou');

    window.dispatchEvent(new Event('offline'));
    fixture.detectChanges();
    expect(status().textContent).toContain('Assim que a internet');

    window.dispatchEvent(new Event('online'));
  });
});
