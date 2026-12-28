import {
  ACTIVITIES,
  ACTIVITY_IDS,
  Activity,
  findActivity,
  findActivityChallenge,
  MatchActivity,
  NumbersActivity,
  SequenceChallenge,
  SequencesActivity,
  SortActivity,
  TOTAL_CHALLENGES,
  TraceActivity,
} from './activities';

function activitiesOfType<T extends Activity['type']>(type: T): Extract<Activity, { type: T }>[] {
  return ACTIVITIES.filter((activity): activity is Extract<Activity, { type: T }> => {
    return activity.type === type;
  });
}

describe('catálogo de atividades', () => {
  it('tem seis atividades e vinte e cinco desafios', () => {
    expect(ACTIVITY_IDS).toEqual([
      'pares',
      'numeros',
      'caminho',
      'conte',
      'classificar',
      'sequencias',
    ]);
    expect(ACTIVITIES.map((activity) => activity.id)).toEqual([...ACTIVITY_IDS]);
    expect(TOTAL_CHALLENGES).toBe(25);
    expect(ACTIVITIES.map((activity) => activity.challenges.length)).toEqual([3, 6, 6, 2, 4, 4]);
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

  it('descreve potes e itens válidos em classificar e guardar', () => {
    const sorting: SortActivity[] = activitiesOfType('sort');
    expect(sorting).toHaveLength(1);
    expect(sorting[0]!.challenges.map((challenge) => challenge.id)).toEqual([
      'cores',
      'tamanhos',
      'frutas-bichos',
      'roupas-brinquedos',
    ]);

    for (const challenge of sorting[0]!.challenges) {
      expect(challenge.bins.length).toBeGreaterThanOrEqual(2);
      expect(challenge.bins.length).toBeLessThanOrEqual(3);
      expect(challenge.items.length).toBeGreaterThanOrEqual(6);
      expect(challenge.prompt.length).toBeGreaterThan(0);
      expect(challenge.success.length).toBeGreaterThan(0);

      const binIds = challenge.bins.map((bin) => bin.id);
      expect(new Set(binIds).size).toBe(binIds.length);
      const itemIds = challenge.items.map((item) => item.id);
      expect(new Set(itemIds).size).toBe(itemIds.length);

      for (const bin of challenge.bins) {
        expect(bin.label.length).toBeGreaterThan(0);
        expect(bin.emoji.length).toBeGreaterThan(0);
        expect(bin.color).toMatch(/^#[0-9a-f]{6}$/i);
        expect(bin.soft).toMatch(/^#[0-9a-f]{6}$/i);
      }

      for (const item of challenge.items) {
        expect(item.label.length).toBeGreaterThan(0);
        expect(item.emoji.length).toBeGreaterThan(0);
        expect(binIds).toContain(item.binId);
      }

      // Every pocket should receive at least one item, and the items should be mixed.
      for (const binId of binIds) {
        expect(challenge.items.some((item) => item.binId === binId)).toBe(true);
      }
      expect(challenge.items[0]!.binId).not.toBe(challenge.items.at(-1)!.binId);
    }

    const sizes = sorting[0]!.challenges.find((challenge) => challenge.id === 'tamanhos');
    expect(sizes?.items.filter((item) => item.size === 'big')).toHaveLength(3);
    expect(sizes?.items.filter((item) => item.size === 'small')).toHaveLength(3);
  });

  it('descreve sequências, ordem e escolhas com respostas válidas', () => {
    const sequences: SequencesActivity[] = activitiesOfType('sequences');
    expect(sequences).toHaveLength(1);
    expect(sequences[0]!.challenges.map((challenge) => challenge.id)).toEqual([
      'padrao',
      'tamanho',
      'igual-diferente',
      'dentro-fora',
    ]);

    for (const challenge of sequences[0]!.challenges) {
      expect(challenge.prompt.length).toBeGreaterThan(0);
      expect(challenge.success.length).toBeGreaterThan(0);
      expect(challenge.icon.length).toBeGreaterThan(0);

      if (challenge.kind === 'pattern') {
        expect(challenge.title).toBe('O que vem depois?');
        expect(challenge.prompt).toContain('maçã, banana, maçã, banana');
        expect(
          challenge.sequence.map((token) => (token.kind === 'numeral' ? token.value : token.emoji)),
        ).toEqual(['🍎', '🍌', '🍎', '🍌']);
        expect(challenge.answer).toMatchObject({ kind: 'emoji', emoji: '🍎', label: 'Maçã' });
        expect(
          challenge.options.map((option) =>
            option.kind === 'numeral' ? option.value : option.emoji,
          ),
        ).toEqual(['🍌', '🍎']);
        expect(challenge.options).toHaveLength(2);
        expect(challenge.options.map((option) => option.id)).toContain(challenge.answer.id);
        expect(new Set(challenge.options.map((option) => option.id)).size).toBe(
          challenge.options.length,
        );
      } else if (challenge.kind === 'order') {
        expect(challenge.pieces.map((piece) => piece.rank).sort()).toEqual([1, 2, 3]);
        expect(new Set(challenge.pieces.map((piece) => piece.id)).size).toBe(3);
      } else {
        expect(challenge.rounds.length).toBe(2);
      }
    }

    const choice = sequences[0]!.challenges.find(
      (challenge): challenge is Extract<SequenceChallenge, { kind: 'choice' }> =>
        challenge.kind === 'choice',
    );
    expect(choice).toBeDefined();

    for (const challenge of sequences[0]!.challenges) {
      if (challenge.kind !== 'choice') {
        continue;
      }
      for (const round of challenge.rounds) {
        const optionIds =
          round.layout === 'reference'
            ? (round.options ?? []).map((option) => option.id)
            : [...(round.scene?.inside ?? []), ...(round.scene?.outside ?? [])].map(
                (option) => option.id,
              );
        expect(optionIds).toContain(round.answerId);
        expect(new Set(optionIds).size).toBe(optionIds.length);
      }
    }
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
