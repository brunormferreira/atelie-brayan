import { TestBed } from '@angular/core/testing';
import { ActivitiesStore } from './activities.store';
import { ActivityId } from '../data/activities';

const PROGRESS_KEY = 'pinta-brayan:v1:activities:progress';

describe('ActivitiesStore', () => {
  let store: ActivitiesStore;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    store = TestBed.inject(ActivitiesStore);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('começa sem desafios concluídos', () => {
    expect(store.totalActivities).toBe(6);
    expect(store.totalCompleted()).toBe(0);
    expect(store.completedActivities()).toBe(0);
    expect(store.progressFor('pares')).toEqual({ completed: 0, total: 3, allComplete: false });
    expect(store.progressFor('classificar')).toEqual({
      completed: 0,
      total: 4,
      allComplete: false,
    });
    expect(store.progressFor('sequencias')).toEqual({
      completed: 0,
      total: 4,
      allComplete: false,
    });
    expect(store.nextChallenge('pares')?.id).toBe('bichos');
    expect(store.nextChallenge('classificar')?.id).toBe('cores');
    expect(store.nextChallenge('sequencias')?.id).toBe('padrao');
    expect(store.nextChallenge('nao-existe' as ActivityId)).toBeUndefined();
  });

  it('guarda o progresso, ignora repetidos e desafios desconhecidos', () => {
    expect(store.complete('pares', 'bichos')).toBe(true);
    expect(store.complete('pares', 'bichos')).toBe(false);
    expect(store.complete('pares', 'nao-existe')).toBe(false);
    expect(store.complete('nao-existe' as ActivityId, 'bichos')).toBe(false);

    expect(store.isChallengeDone('pares', 'bichos')).toBe(true);
    expect(store.progressFor('pares')).toEqual({ completed: 1, total: 3, allComplete: false });
    expect(store.totalCompleted()).toBe(1);
    expect(store.nextChallenge('pares')?.id).toBe('frutas');
    expect(JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? 'null')).toEqual({
      pares: ['bichos'],
      numeros: [],
      caminho: [],
      conte: [],
      classificar: [],
      sequencias: [],
    });
  });

  it('guarda o progresso de sequências e noções sem duplicar', () => {
    expect(store.complete('sequencias', 'padrao')).toBe(true);
    expect(store.complete('sequencias', 'padrao')).toBe(false);
    expect(store.complete('sequencias', 'inventado')).toBe(false);
    expect(store.progressFor('sequencias')).toEqual({
      completed: 1,
      total: 4,
      allComplete: false,
    });
    expect(store.nextChallenge('sequencias')?.id).toBe('tamanho');

    for (const id of ['tamanho', 'igual-diferente', 'dentro-fora']) {
      expect(store.complete('sequencias', id)).toBe(true);
    }
    expect(store.progressFor('sequencias')).toEqual({
      completed: 4,
      total: 4,
      allComplete: true,
    });
    expect(store.nextChallenge('sequencias')?.id).toBe('padrao');
  });

  it('guarda o progresso de classificar e guardar sem duplicar', () => {
    expect(store.complete('classificar', 'cores')).toBe(true);
    expect(store.complete('classificar', 'cores')).toBe(false);
    expect(store.complete('classificar', 'inventado')).toBe(false);
    expect(store.progressFor('classificar')).toEqual({
      completed: 1,
      total: 4,
      allComplete: false,
    });
    expect(store.isChallengeDone('classificar', 'cores')).toBe(true);
    expect(store.nextChallenge('classificar')?.id).toBe('tamanhos');

    for (const id of ['tamanhos', 'frutas-bichos', 'roupas-brinquedos']) {
      expect(store.complete('classificar', id)).toBe(true);
    }
    expect(store.progressFor('classificar')).toEqual({
      completed: 4,
      total: 4,
      allComplete: true,
    });
    expect(store.completedActivities()).toBe(1);
    expect(store.nextChallenge('classificar')?.id).toBe('cores');
  });

  it('marca uma atividade completa e volta ao primeiro desafio depois de tudo pronto', () => {
    for (const challenge of ['bichos', 'frutas', 'cantinhos']) {
      expect(store.complete('pares', challenge)).toBe(true);
    }

    expect(store.progressFor('pares')).toEqual({ completed: 3, total: 3, allComplete: true });
    expect(store.completedActivities()).toBe(1);
    expect(store.nextChallenge('pares')?.id).toBe('bichos');
  });

  it('restaura o progresso salvo e filtra dados corrompidos', () => {
    localStorage.setItem(
      PROGRESS_KEY,
      JSON.stringify({
        pares: ['bichos', 'bichos', 'inventado', 42],
        numeros: 'não é lista',
        caminho: ['flor'],
        conte: [],
        extra: ['ignorar'],
      }),
    );
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});

    const restored = TestBed.inject(ActivitiesStore);
    expect(restored.completed()).toEqual({
      pares: ['bichos'],
      numeros: [],
      caminho: ['flor'],
      conte: [],
      classificar: [],
      sequencias: [],
    });
    expect(restored.totalCompleted()).toBe(2);

    localStorage.setItem(PROGRESS_KEY, '{quebrado');
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    expect(TestBed.inject(ActivitiesStore).totalCompleted()).toBe(0);
  });

  it('zera o progresso salvo para a criança brincar de novo', () => {
    expect(store.reset()).toBe(false);
    store.complete('pares', 'bichos');
    store.complete('numeros', 'peixinho');
    expect(store.totalCompleted()).toBe(2);

    expect(store.reset()).toBe(true);
    expect(store.completed()).toEqual({
      pares: [],
      numeros: [],
      caminho: [],
      conte: [],
      classificar: [],
      sequencias: [],
    });
    expect(store.totalCompleted()).toBe(0);
    expect(store.completedActivities()).toBe(0);
    expect(store.nextChallenge('numeros')?.id).toBe('casinha');
    expect(localStorage.getItem(PROGRESS_KEY)).toBeNull();
    expect(store.reset()).toBe(false);
  });

  it('continua funcionando em memória quando o armazenamento recusa a gravação', () => {
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Cheio', 'QuotaExceededError');
    });

    try {
      expect(store.complete('conte', 'ate-3')).toBe(true);
      expect(store.isChallengeDone('conte', 'ate-3')).toBe(true);
    } finally {
      setItem.mockRestore();
    }
  });
});
