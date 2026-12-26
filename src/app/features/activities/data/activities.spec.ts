import {
  ACTIVITIES,
  ACTIVITY_IDS,
  Activity,
  findActivity,
  findActivityChallenge,
  MatchActivity,
  NumbersActivity,
  TOTAL_CHALLENGES,
  TraceActivity,
} from './activities';

function activitiesOfType<T extends Activity['type']>(type: T): Extract<Activity, { type: T }>[] {
  return ACTIVITIES.filter((activity): activity is Extract<Activity, { type: T }> => {
    return activity.type === type;
  });
}

describe('catálogo de atividades', () => {
  it('tem quatro atividades e dezessete desafios', () => {
    expect(ACTIVITY_IDS).toEqual(['pares', 'numeros', 'caminho', 'conte']);
    expect(ACTIVITIES.map((activity) => activity.id)).toEqual([...ACTIVITY_IDS]);
    expect(TOTAL_CHALLENGES).toBe(17);
    expect(ACTIVITIES.map((activity) => activity.challenges.length)).toEqual([3, 6, 6, 2]);
  });

  it('mantém ids de atividade e de desafio únicos', () => {
    expect(new Set(ACTIVITIES.map((activity) => activity.id)).size).toBe(ACTIVITIES.length);

    for (const activity of ACTIVITIES) {
      const ids = activity.challenges.map((challenge) => challenge.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(ids.length).toBeGreaterThanOrEqual(2);
      expect(activity.title.length).toBeGreaterThan(0);
      expect(activity.tagline.length).toBeGreaterThan(0);
      expect(activity.emoji.length).toBeGreaterThan(0);
    }
  });

  it('descreve os desafios de ligar pares e contar com colunas válidas', () => {
    const matches: MatchActivity[] = activitiesOfType('match');
    expect(matches.map((activity) => activity.id)).toEqual(['pares', 'conte']);

    for (const activity of matches) {
      for (const challenge of activity.challenges) {
        expect(challenge.pairs.length).toBe(3);
        expect([...challenge.rightOrder].sort()).toEqual([0, 1, 2]);
        expect(challenge.prompt.length).toBeGreaterThan(0);
        expect(challenge.success.length).toBeGreaterThan(0);

        for (const pair of challenge.pairs) {
          expect(pair.id.length).toBeGreaterThan(0);
          expect(pair.left.label.length).toBeGreaterThan(0);
          expect(pair.right.label.length).toBeGreaterThan(0);

          if (activity.id === 'conte') {
            expect(pair.left.kind).toBe('count');
            expect(pair.right.kind).toBe('numeral');
            if (pair.left.kind === 'count' && pair.right.kind === 'numeral') {
              expect(pair.left.count).toBeGreaterThanOrEqual(1);
              expect(pair.left.count).toBeLessThanOrEqual(5);
              expect(pair.right.numeral).toBe(pair.left.count);
            }
          }
        }
      }
    }

    const counting = findActivity('conte');
    expect(counting?.challenges.map((challenge) => challenge.id)).toEqual(['ate-3', 'ate-5']);
  });

  it('posiciona os cinco números dentro do tabuleiro 0–100', () => {
    const numbers: NumbersActivity[] = activitiesOfType('numbers');
    expect(numbers).toHaveLength(1);
    expect(numbers[0]!.challenges.map((challenge) => challenge.id)).toEqual([
      'casinha',
      'foguete',
      'barquinho',
      'peixinho',
      'gatinho',
      'balao',
    ]);

    for (const challenge of numbers[0]!.challenges) {
      expect(challenge.points).toHaveLength(5);
      for (const point of challenge.points) {
        expect(point.x).toBeGreaterThanOrEqual(0);
        expect(point.x).toBeLessThanOrEqual(100);
        expect(point.y).toBeGreaterThanOrEqual(0);
        expect(point.y).toBeLessThanOrEqual(100);
      }
      expect(challenge.emoji.length).toBeGreaterThan(0);
      expect(challenge.soft).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });

  it('desenha caminhos em complexidade crescente com margem de segurança', () => {
    const trace: TraceActivity[] = activitiesOfType('trace');
    expect(trace).toHaveLength(1);
    expect(trace[0]!.challenges.map((challenge) => challenge.id)).toEqual([
      'flor',
      'osso',
      'lua',
      'mar',
      'cenoura',
      'folha',
    ]);

    const waypointCounts: number[] = [];
    for (const challenge of trace[0]!.challenges) {
      expect(challenge.waypoints.length).toBeGreaterThanOrEqual(2);
      waypointCounts.push(challenge.waypoints.length);
      expect(challenge.fromEmoji.length).toBeGreaterThan(0);
      expect(challenge.toEmoji.length).toBeGreaterThan(0);
      for (const point of challenge.waypoints) {
        expect(point.x).toBeGreaterThan(5);
        expect(point.x).toBeLessThan(95);
        expect(point.y).toBeGreaterThan(5);
        expect(point.y).toBeLessThan(95);
      }
    }
    expect(waypointCounts).toEqual([...waypointCounts].sort((a, b) => a - b));
  });

  it('encontra atividades e desafios por id', () => {
    expect(findActivity('pares')?.title).toBe('Quem combina?');
    expect(findActivity('nao-existe')).toBeUndefined();
    expect(findActivity(null)).toBeUndefined();
    expect(findActivityChallenge('numeros', 'casinha')?.title).toBe('Casinha');
    expect(findActivityChallenge('numeros', 'nao-existe')).toBeUndefined();
    expect(findActivityChallenge('nao-existe', 'casinha')).toBeUndefined();
    expect(findActivityChallenge('numeros', undefined)).toBeUndefined();
  });
});
