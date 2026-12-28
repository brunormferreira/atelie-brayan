import type { Point } from '../utils/trace-path';

export const ACTIVITY_IDS = [
  'pares',
  'numeros',
  'caminho',
  'conte',
  'classificar',
  'sequencias',
] as const;

export type ActivityId = (typeof ACTIVITY_IDS)[number];

export interface ActivityBase {
  readonly id: ActivityId;
  readonly title: string;
  readonly tagline: string;
  readonly description: string;
  readonly emoji: string;
  readonly accent: string;
  readonly accentSoft: string;
}

export type MatchCardContent =
  | { readonly kind: 'emoji'; readonly emoji: string; readonly label: string }
  | { readonly kind: 'swatch'; readonly color: string; readonly label: string }
  | {
      readonly kind: 'count';
      readonly emoji: string;
      readonly count: number;
      readonly label: string;
    }
  | { readonly kind: 'numeral'; readonly numeral: number; readonly label: string };

export interface MatchPair {
  readonly id: string;
  readonly color: string;
  readonly left: MatchCardContent;
  readonly right: MatchCardContent;
}

export interface MatchChallenge {
  readonly id: string;
  readonly title: string;
  readonly prompt: string;
  readonly success: string;
  readonly leftLabel: string;
  readonly rightLabel: string;
  readonly pairs: readonly MatchPair[];
  /**
   * Which pair sits on each row of the right column. Keeping it explicit makes
   * the layout deterministic for tests while still mixing the matches up.
   */
  readonly rightOrder: readonly number[];
}

export interface MatchActivity extends ActivityBase {
  readonly type: 'match';
  readonly challenges: readonly MatchChallenge[];
}

export interface NumberPuzzle {
  readonly id: string;
  readonly title: string;
  readonly prompt: string;
  readonly success: string;
  readonly emoji: string;
  readonly color: string;
  readonly soft: string;
  /** The five numbered points, in order from 1 to 5, on a 0-100 board. */
  readonly points: readonly Point[];
  /** Optional smooth outline (0-100 coordinates) passing through the points. */
  readonly outline?: string;
}

export interface NumbersActivity extends ActivityBase {
  readonly type: 'numbers';
  readonly challenges: readonly NumberPuzzle[];
}

export interface TraceChallenge {
  readonly id: string;
  readonly title: string;
  readonly prompt: string;
  readonly success: string;
  readonly fromEmoji: string;
  readonly toEmoji: string;
  readonly color: string;
  readonly soft: string;
  readonly waypoints: readonly Point[];
}

export interface TraceActivity extends ActivityBase {
  readonly type: 'trace';
  readonly challenges: readonly TraceChallenge[];
}

export interface SortBin {
  readonly id: string;
  readonly label: string;
  readonly emoji: string;
  readonly color: string;
  readonly soft: string;
}

export interface SortItem {
  readonly id: string;
  readonly binId: string;
  readonly label: string;
  readonly emoji: string;
  /** Scales the art so size sorting is visible without relying on text. */
  readonly size?: 'big' | 'small';
}

export interface SortChallenge {
  readonly id: string;
  readonly title: string;
  readonly prompt: string;
  readonly success: string;
  readonly bins: readonly SortBin[];
  readonly items: readonly SortItem[];
}

export interface SortActivity extends ActivityBase {
  readonly type: 'sort';
  readonly challenges: readonly SortChallenge[];
}

export type SequenceToken =
  | { readonly id: string; readonly kind: 'emoji'; readonly emoji: string; readonly label: string }
  | {
      readonly id: string;
      readonly kind: 'numeral';
      readonly value: number;
      readonly label: string;
    };

export interface PatternChallenge {
  readonly id: string;
  readonly kind: 'pattern';
  readonly title: string;
  readonly prompt: string;
  readonly success: string;
  readonly icon: string;
  readonly sequence: readonly SequenceToken[];
  readonly answer: SequenceToken;
  readonly options: readonly SequenceToken[];
}

export type OrderSize = 'small' | 'medium' | 'big';

export interface OrderPiece {
  readonly id: string;
  /** 1 is the smallest piece, 3 is the biggest. */
  readonly rank: 1 | 2 | 3;
  readonly size: OrderSize;
  readonly emoji: string;
  readonly label: string;
}

export interface OrderChallenge {
  readonly id: string;
  readonly kind: 'order';
  readonly title: string;
  readonly prompt: string;
  readonly success: string;
  readonly icon: string;
  readonly pieces: readonly OrderPiece[];
}

export interface ChoiceOption {
  readonly id: string;
  readonly emoji: string;
  readonly label: string;
}

export interface ChoiceScene {
  readonly containerEmoji: string;
  readonly containerLabel: string;
  readonly inside: readonly ChoiceOption[];
  readonly outside: readonly ChoiceOption[];
}

export interface ChoiceRound {
  readonly id: string;
  readonly prompt: string;
  readonly layout: 'reference' | 'scene';
  readonly reference?: ChoiceOption;
  readonly options?: readonly ChoiceOption[];
  readonly scene?: ChoiceScene;
  readonly answerId: string;
}

export interface ChoiceChallenge {
  readonly id: string;
  readonly kind: 'choice';
  readonly title: string;
  readonly prompt: string;
  readonly success: string;
  readonly icon: string;
  readonly rounds: readonly ChoiceRound[];
}

export type SequenceChallenge = PatternChallenge | OrderChallenge | ChoiceChallenge;

export interface SequencesActivity extends ActivityBase {
  readonly type: 'sequences';
  readonly challenges: readonly SequenceChallenge[];
}

export type Activity =
  MatchActivity | NumbersActivity | TraceActivity | SortActivity | SequencesActivity;
export type ActivityChallenge =
  MatchChallenge | NumberPuzzle | TraceChallenge | SortChallenge | SequenceChallenge;

const PAIR_COLORS = ['#c94f5a', '#2f6fd0', '#1f8a70', '#7a4fc9', '#b86e00', '#c24b8a'] as const;

export const ACTIVITIES: readonly Activity[] = [
  {
    id: 'pares',
    type: 'match',
    title: 'Quem combina?',
    tagline: 'Ligue cada coisa ao seu par',
    description: 'Bichos, frutas e cantinhos para juntar',
    emoji: '🧩',
    accent: '#d9535f',
    accentSoft: '#ffe8e8',
    challenges: [
      {
        id: 'bichos',
        title: 'Bichos e comidas',
        prompt: 'Toque em um bicho e depois na comida dele.',
        success: 'Você juntou cada bicho à sua comida!',
        leftLabel: 'Bichos',
        rightLabel: 'Comidas',
        rightOrder: [1, 2, 0],
        pairs: [
          {
            id: 'cachorro',
            color: PAIR_COLORS[0]!,
            left: { kind: 'emoji', emoji: '🐶', label: 'Cachorro' },
            right: { kind: 'emoji', emoji: '🦴', label: 'Ossinho' },
          },
          {
            id: 'gato',
            color: PAIR_COLORS[1]!,
            left: { kind: 'emoji', emoji: '🐱', label: 'Gatinho' },
            right: { kind: 'emoji', emoji: '🐟', label: 'Peixinho' },
          },
          {
            id: 'coelho',
            color: PAIR_COLORS[2]!,
            left: { kind: 'emoji', emoji: '🐰', label: 'Coelhinho' },
            right: { kind: 'emoji', emoji: '🥕', label: 'Cenourinha' },
          },
        ],
      },
      {
        id: 'frutas',
        title: 'Frutas e cores',
        prompt: 'Cada fruta tem a sua cor. Qual combina?',
        success: 'As frutas encontraram as suas cores!',
        leftLabel: 'Frutas',
        rightLabel: 'Cores',
        rightOrder: [2, 0, 1],
        pairs: [
          {
            id: 'maca',
            color: PAIR_COLORS[0]!,
            left: { kind: 'emoji', emoji: '🍎', label: 'Maçã' },
            right: { kind: 'swatch', color: '#ef4b5c', label: 'Vermelho' },
          },
          {
            id: 'limao',
            color: PAIR_COLORS[4]!,
            left: { kind: 'emoji', emoji: '🍋', label: 'Limão' },
            right: { kind: 'swatch', color: '#f2c230', label: 'Amarelo' },
          },
          {
            id: 'uva',
            color: PAIR_COLORS[3]!,
            left: { kind: 'emoji', emoji: '🍇', label: 'Uva' },
            right: { kind: 'swatch', color: '#8b5ed8', label: 'Roxo' },
          },
        ],
      },
      {
        id: 'cantinhos',
        title: 'Cada um no seu cantinho',
        prompt: 'Descubra onde cada amigo fica.',
        success: 'Todo mundo achou o seu cantinho!',
        leftLabel: 'Quem é',
        rightLabel: 'Onde fica',
        rightOrder: [1, 2, 0],
        pairs: [
          {
            id: 'passaro',
            color: PAIR_COLORS[1]!,
            left: { kind: 'emoji', emoji: '🐦', label: 'Pássaro' },
            right: { kind: 'emoji', emoji: '🌳', label: 'Árvore' },
          },
          {
            id: 'abelha',
            color: PAIR_COLORS[4]!,
            left: { kind: 'emoji', emoji: '🐝', label: 'Abelha' },
            right: { kind: 'emoji', emoji: '🌼', label: 'Flor' },
          },
          {
            id: 'peixinho',
            color: PAIR_COLORS[2]!,
            left: { kind: 'emoji', emoji: '🐠', label: 'Peixinho' },
            right: { kind: 'emoji', emoji: '🌊', label: 'Ondinha' },
          },
        ],
      },
    ],
  },
  {
    id: 'numeros',
    type: 'numbers',
    title: 'Ligue os números',
    tagline: '1 → 2 → 3 → 4 → 5',
    description: 'Siga a ordem e veja um desenho aparecer',
    emoji: '✏️',
    accent: '#2f6fd0',
    accentSoft: '#e7f1ff',
    challenges: [
      {
        id: 'casinha',
        title: 'Casinha',
        prompt: 'Ligue os números de 1 até 5 e veja o que aparece.',
        success: 'Olha a casinha! Você ligou de 1 a 5.',
        emoji: '🏠',
        color: '#c94f5a',
        soft: '#ffe1dc',
        points: [
          { x: 50, y: 16 },
          { x: 82, y: 44 },
          { x: 74, y: 84 },
          { x: 26, y: 84 },
          { x: 18, y: 44 },
        ],
      },
      {
        id: 'foguete',
        title: 'Foguete',
        prompt: 'Continue ligando na ordem certa: 1, 2, 3, 4, 5.',
        success: 'Um, dois, três, quatro, cinco... decolou o foguete!',
        emoji: '🚀',
        color: '#2f6fd0',
        soft: '#dbe9ff',
        points: [
          { x: 50, y: 12 },
          { x: 76, y: 46 },
          { x: 64, y: 84 },
          { x: 36, y: 84 },
          { x: 24, y: 46 },
        ],
      },
      {
        id: 'barquinho',
        title: 'Barquinho',
        prompt: 'Ligue de 1 a 5 e navegue até o desenho.',
        success: 'O barquinho ficou pronto! Você contou até 5.',
        emoji: '⛵',
        color: '#1f8a70',
        soft: '#d8f6ec',
        points: [
          { x: 50, y: 13 },
          { x: 74, y: 52 },
          { x: 84, y: 82 },
          { x: 16, y: 82 },
          { x: 26, y: 52 },
        ],
      },
      {
        id: 'peixinho',
        title: 'Peixinho',
        prompt: 'Ligue os números de 1 a 5 e veja o peixinho aparecer.',
        success: 'Olha o peixinho! Você ligou de 1 a 5.',
        emoji: '🐠',
        color: '#7a4fc9',
        soft: '#ece4ff',
        points: [
          { x: 9, y: 24 },
          { x: 47, y: 15 },
          { x: 91, y: 50 },
          { x: 47, y: 85 },
          { x: 9, y: 76 },
        ],
        outline:
          'M9 24C22 19 34 15 47 15C69 15 85 34 91 50C85 66 69 85 47 85C34 85 22 81 9 76C24 69 34 58 34 50C34 42 24 31 9 24Z',
      },
      {
        id: 'gatinho',
        title: 'Gatinho',
        prompt: 'Na ordem certa: 1, 2, 3, 4, 5. Qual bicho vai aparecer?',
        success: 'Miau! O gatinho apareceu inteirinho.',
        emoji: '🐱',
        color: '#b86e00',
        soft: '#ffefd6',
        points: [
          { x: 20, y: 16 },
          { x: 80, y: 16 },
          { x: 88, y: 62 },
          { x: 50, y: 88 },
          { x: 12, y: 62 },
        ],
      },
      {
        id: 'balao',
        title: 'Balão',
        prompt: 'Ligue os números de 1 até 5 e veja o balão subir.',
        success: 'O balão ficou colorido! Você contou até 5.',
        emoji: '🎈',
        color: '#c24b8a',
        soft: '#ffe3f1',
        points: [
          { x: 50, y: 12 },
          { x: 82, y: 38 },
          { x: 64, y: 72 },
          { x: 36, y: 72 },
          { x: 18, y: 38 },
        ],
      },
    ],
  },
  {
    id: 'caminho',
    type: 'trace',
    title: 'Siga a linha',
    tagline: 'Leve cada amigo até o fim',
    description: 'Caminhos retos, curvos e em zigue-zague',
    emoji: '🐝',
    accent: '#c97b12',
    accentSoft: '#fff2d9',
    challenges: [
      {
        id: 'flor',
        title: 'Abelha e a flor',
        prompt: 'Leve a abelha até a flor seguindo a linha.',
        success: 'A abelha chegou à flor! Que caminho bonito.',
        fromEmoji: '🐝',
        toEmoji: '🌼',
        color: '#c97b12',
        soft: '#ffefc2',
        waypoints: [
          { x: 12, y: 58 },
          { x: 30, y: 44 },
          { x: 50, y: 60 },
          { x: 70, y: 44 },
          { x: 88, y: 50 },
        ],
      },
      {
        id: 'osso',
        title: 'Cachorro e o osso',
        prompt: 'Faça uma curva bem funda: leve o cachorro até o osso.',
        success: 'O cachorro achou o osso! Você seguiu a linha.',
        fromEmoji: '🐶',
        toEmoji: '🦴',
        color: '#9a5b24',
        soft: '#ffe9d2',
        waypoints: [
          { x: 12, y: 28 },
          { x: 28, y: 62 },
          { x: 52, y: 72 },
          { x: 72, y: 42 },
          { x: 88, y: 26 },
        ],
      },
      {
        id: 'lua',
        title: 'Estrela e a lua',
        prompt: 'Desenhe um arco bem alto: leve a estrela até a lua.',
        success: 'A estrela encontrou a lua! Que arco lindo.',
        fromEmoji: '⭐',
        toEmoji: '🌙',
        color: '#6a4fd0',
        soft: '#ebe5ff',
        waypoints: [
          { x: 12, y: 78 },
          { x: 28, y: 42 },
          { x: 52, y: 22 },
          { x: 76, y: 40 },
          { x: 88, y: 74 },
        ],
      },
      {
        id: 'mar',
        title: 'Peixinho e o mar',
        prompt: 'Deslize o dedinho e leve o peixinho até o mar.',
        success: 'O peixinho mergulhou no mar! Você seguiu a linha.',
        fromEmoji: '🐠',
        toEmoji: '🌊',
        color: '#2f6fd0',
        soft: '#dbe9ff',
        waypoints: [
          { x: 12, y: 34 },
          { x: 32, y: 34 },
          { x: 40, y: 66 },
          { x: 62, y: 66 },
          { x: 70, y: 36 },
          { x: 88, y: 36 },
        ],
      },
      {
        id: 'cenoura',
        title: 'Coelho e a cenoura',
        prompt: 'Agora um caminho em zigue-zague: leve o coelho até a cenoura.',
        success: 'O coelho encontrou a cenoura! Você foi até o fim.',
        fromEmoji: '🐰',
        toEmoji: '🥕',
        color: '#1f8a70',
        soft: '#d8f6ec',
        waypoints: [
          { x: 12, y: 26 },
          { x: 34, y: 26 },
          { x: 34, y: 52 },
          { x: 58, y: 52 },
          { x: 58, y: 76 },
          { x: 88, y: 76 },
        ],
      },
      {
        id: 'folha',
        title: 'Joaninha e a folha',
        prompt: 'Agora o zigue-zague mais comprido: leve a joaninha até a folha.',
        success: 'A joaninha pousou na folha! Você venceu o zigue-zague.',
        fromEmoji: '🐞',
        toEmoji: '🍃',
        color: '#2e7d32',
        soft: '#def7e2',
        waypoints: [
          { x: 12, y: 30 },
          { x: 27, y: 74 },
          { x: 42, y: 26 },
          { x: 57, y: 74 },
          { x: 72, y: 28 },
          { x: 88, y: 72 },
        ],
      },
    ],
  },
  {
    id: 'conte',
    type: 'match',
    title: 'Conte e ligue',
    tagline: 'Conte os grupos e ache o número',
    description: 'Quantidades de 1 a 5 para contar devagar',
    emoji: '🔢',
    accent: '#1f8a70',
    accentSoft: '#def7ef',
    challenges: [
      {
        id: 'ate-3',
        title: 'De 1 a 3',
        prompt: 'Conte cada grupo e ligue ao número certo.',
        success: 'Você contou de 1 até 3!',
        leftLabel: 'Quantos são?',
        rightLabel: 'Números',
        rightOrder: [1, 2, 0],
        pairs: [
          {
            id: 'um',
            color: PAIR_COLORS[0]!,
            left: { kind: 'count', emoji: '🐤', count: 1, label: '1 pintinho' },
            right: { kind: 'numeral', numeral: 1, label: 'Número 1' },
          },
          {
            id: 'dois',
            color: PAIR_COLORS[1]!,
            left: { kind: 'count', emoji: '🐞', count: 2, label: '2 joaninhas' },
            right: { kind: 'numeral', numeral: 2, label: 'Número 2' },
          },
          {
            id: 'tres',
            color: PAIR_COLORS[2]!,
            left: { kind: 'count', emoji: '🐸', count: 3, label: '3 sapinhos' },
            right: { kind: 'numeral', numeral: 3, label: 'Número 3' },
          },
        ],
      },
      {
        id: 'ate-5',
        title: 'Até 5',
        prompt: 'Agora conte os grupos maiores e ligue aos números.',
        success: 'Você contou até 5! Que orgulho.',
        leftLabel: 'Quantos são?',
        rightLabel: 'Números',
        rightOrder: [1, 2, 0],
        pairs: [
          {
            id: 'dois-morangos',
            color: PAIR_COLORS[0]!,
            left: { kind: 'count', emoji: '🍓', count: 2, label: '2 morangos' },
            right: { kind: 'numeral', numeral: 2, label: 'Número 2' },
          },
          {
            id: 'quatro-peixes',
            color: PAIR_COLORS[1]!,
            left: { kind: 'count', emoji: '🐠', count: 4, label: '4 peixinhos' },
            right: { kind: 'numeral', numeral: 4, label: 'Número 4' },
          },
          {
            id: 'cinco-estrelas',
            color: PAIR_COLORS[4]!,
            left: { kind: 'count', emoji: '⭐', count: 5, label: '5 estrelinhas' },
            right: { kind: 'numeral', numeral: 5, label: 'Número 5' },
          },
        ],
      },
    ],
  },
  {
    id: 'classificar',
    type: 'sort',
    title: 'Classificar e guardar',
    tagline: 'Guarde cada coisa no pote certo',
    description: 'Por cor, tamanho e categoria',
    emoji: '🧺',
    accent: '#7a4fc9',
    accentSoft: '#ece4ff',
    challenges: [
      {
        id: 'cores',
        title: 'Por cor',
        prompt: 'Guarde cada coisa no pote da sua cor.',
        success: 'Tudo guardado por cor! Que organização.',
        bins: [
          { id: 'vermelho', label: 'Vermelho', emoji: '🔴', color: '#d64550', soft: '#ffe3e3' },
          { id: 'azul', label: 'Azul', emoji: '🔵', color: '#2f6fd0', soft: '#dbe9ff' },
          { id: 'amarelo', label: 'Amarelo', emoji: '🟡', color: '#c99700', soft: '#fff3c4' },
        ],
        items: [
          { id: 'maca', binId: 'vermelho', label: 'Maçã', emoji: '🍎' },
          { id: 'peixinho', binId: 'azul', label: 'Peixinho', emoji: '🐟' },
          { id: 'sol', binId: 'amarelo', label: 'Sol', emoji: '☀️' },
          { id: 'coracao', binId: 'vermelho', label: 'Coração', emoji: '❤️' },
          { id: 'baleia', binId: 'azul', label: 'Baleia', emoji: '🐳' },
          { id: 'estrela', binId: 'amarelo', label: 'Estrela', emoji: '⭐' },
        ],
      },
      {
        id: 'tamanhos',
        title: 'Por tamanho',
        prompt: 'Grande vai no pote dos grandes; pequeno vai no dos pequenos.',
        success: 'Você separou os grandes dos pequenos!',
        bins: [
          { id: 'grande', label: 'Grandes', emoji: '🐘', color: '#7a4fc9', soft: '#ece4ff' },
          { id: 'pequeno', label: 'Pequenos', emoji: '🐭', color: '#1f8a70', soft: '#d8f6ec' },
        ],
        items: [
          {
            id: 'estrela-grande',
            binId: 'grande',
            label: 'Estrela grande',
            emoji: '⭐',
            size: 'big',
          },
          {
            id: 'coracao-pequeno',
            binId: 'pequeno',
            label: 'Coração pequeno',
            emoji: '❤️',
            size: 'small',
          },
          { id: 'flor-grande', binId: 'grande', label: 'Flor grande', emoji: '🌸', size: 'big' },
          {
            id: 'estrela-pequena',
            binId: 'pequeno',
            label: 'Estrela pequena',
            emoji: '⭐',
            size: 'small',
          },
          {
            id: 'coracao-grande',
            binId: 'grande',
            label: 'Coração grande',
            emoji: '❤️',
            size: 'big',
          },
          {
            id: 'flor-pequena',
            binId: 'pequeno',
            label: 'Flor pequena',
            emoji: '🌸',
            size: 'small',
          },
        ],
      },
      {
        id: 'frutas-bichos',
        title: 'Frutas e bichos',
        prompt: 'Frutas em um pote, bichos no outro.',
        success: 'Frutas e bichos, cada um no seu pote!',
        bins: [
          { id: 'frutas', label: 'Frutas', emoji: '🍉', color: '#d8663c', soft: '#ffe8dc' },
          { id: 'bichos', label: 'Bichos', emoji: '🐾', color: '#1f8a70', soft: '#d8f6ec' },
        ],
        items: [
          { id: 'fruta-maca', binId: 'frutas', label: 'Maçã', emoji: '🍎' },
          { id: 'bicho-cachorro', binId: 'bichos', label: 'Cachorro', emoji: '🐶' },
          { id: 'fruta-banana', binId: 'frutas', label: 'Banana', emoji: '🍌' },
          { id: 'bicho-gatinho', binId: 'bichos', label: 'Gatinho', emoji: '🐱' },
          { id: 'fruta-morango', binId: 'frutas', label: 'Morango', emoji: '🍓' },
          { id: 'bicho-coelhinho', binId: 'bichos', label: 'Coelhinho', emoji: '🐰' },
        ],
      },
      {
        id: 'roupas-brinquedos',
        title: 'Roupas e brinquedos',
        prompt: 'Guarde as roupas e os brinquedos nos potes certos.',
        success: 'Tudo guardado: roupas e brinquedos!',
        bins: [
          { id: 'roupas', label: 'Roupas', emoji: '👕', color: '#c24b8a', soft: '#ffe3f1' },
          { id: 'brinquedos', label: 'Brinquedos', emoji: '🧸', color: '#b86e00', soft: '#ffefd6' },
        ],
        items: [
          { id: 'roupa-camiseta', binId: 'roupas', label: 'Camiseta', emoji: '👕' },
          { id: 'brinquedo-ursinho', binId: 'brinquedos', label: 'Ursinho', emoji: '🧸' },
          { id: 'roupa-meia', binId: 'roupas', label: 'Meia', emoji: '🧦' },
          { id: 'brinquedo-bola', binId: 'brinquedos', label: 'Bola', emoji: '⚽' },
          { id: 'roupa-tenis', binId: 'roupas', label: 'Tênis', emoji: '👟' },
          { id: 'brinquedo-balao', binId: 'brinquedos', label: 'Balão', emoji: '🎈' },
        ],
      },
    ],
  },
  {
    id: 'sequencias',
    type: 'sequences',
    title: 'Sequências e noções',
    tagline: 'Padrões, tamanhos e lugares',
    description: 'Complete, ordene, compare e descubra',
    emoji: '🧠',
    accent: '#c24b8a',
    accentSoft: '#ffe3f1',
    challenges: [
      {
        id: 'padrao',
        kind: 'pattern',
        title: 'O que vem depois?',
        prompt: 'Olhe: maçã, banana, maçã, banana. Qual vem depois?',
        success: 'Você completou a sequência: maçã, banana, maçã, banana, maçã!',
        icon: '🍎',
        sequence: [
          { id: 'seq-maca', kind: 'emoji', emoji: '🍎', label: 'Maçã' },
          { id: 'seq-banana', kind: 'emoji', emoji: '🍌', label: 'Banana' },
          { id: 'seq-maca-b', kind: 'emoji', emoji: '🍎', label: 'Maçã' },
          { id: 'seq-banana-b', kind: 'emoji', emoji: '🍌', label: 'Banana' },
        ],
        answer: { id: 'resp-maca', kind: 'emoji', emoji: '🍎', label: 'Maçã' },
        options: [
          { id: 'opcao-banana', kind: 'emoji', emoji: '🍌', label: 'Banana' },
          { id: 'resp-maca', kind: 'emoji', emoji: '🍎', label: 'Maçã' },
        ],
      },
      {
        id: 'tamanho',
        kind: 'order',
        title: 'Do menor ao maior',
        prompt: 'Coloque as estrelas em ordem: da menor para a maior.',
        success: 'Pequena, média e grande! Você ordenou direitinho.',
        icon: '📏',
        pieces: [
          {
            id: 'estrela-grande',
            rank: 3,
            size: 'big',
            emoji: '⭐',
            label: 'Estrela grande',
          },
          {
            id: 'estrela-pequena',
            rank: 1,
            size: 'small',
            emoji: '⭐',
            label: 'Estrela pequena',
          },
          {
            id: 'estrela-media',
            rank: 2,
            size: 'medium',
            emoji: '⭐',
            label: 'Estrela média',
          },
        ],
      },
      {
        id: 'igual-diferente',
        kind: 'choice',
        title: 'Igual ou diferente',
        prompt: 'Olhe o modelo e toque no que é igual ou diferente.',
        success: 'Você achou o igual e o diferente!',
        icon: '👀',
        rounds: [
          {
            id: 'igual',
            prompt: 'Toque no que é igual ao modelo.',
            layout: 'reference',
            reference: { id: 'sapo-modelo', emoji: '🐸', label: 'Sapo' },
            options: [
              { id: 'porco', emoji: '🐷', label: 'Porco' },
              { id: 'sapo', emoji: '🐸', label: 'Sapo' },
              { id: 'macaco', emoji: '🐵', label: 'Macaco' },
            ],
            answerId: 'sapo',
          },
          {
            id: 'diferente',
            prompt: 'Agora toque no que é diferente do modelo.',
            layout: 'reference',
            reference: { id: 'cachorro-modelo', emoji: '🐶', label: 'Cachorro' },
            options: [
              { id: 'gato', emoji: '🐱', label: 'Gato' },
              { id: 'cachorro', emoji: '🐶', label: 'Cachorro' },
              { id: 'coelho', emoji: '🐰', label: 'Coelho' },
            ],
            answerId: 'gato',
          },
        ],
      },
      {
        id: 'dentro-fora',
        kind: 'choice',
        title: 'Dentro ou fora',
        prompt: 'Olhe a cesta e a caixa e descubra o que está dentro ou fora.',
        success: 'Dentro da cesta e fora da caixa! Você descobriu!',
        icon: '📦',
        rounds: [
          {
            id: 'dentro',
            prompt: 'Toque no que está dentro da cesta.',
            layout: 'scene',
            scene: {
              containerEmoji: '🧺',
              containerLabel: 'Cesta',
              inside: [{ id: 'ursinho', emoji: '🧸', label: 'Ursinho' }],
              outside: [
                { id: 'bola', emoji: '⚽', label: 'Bola' },
                { id: 'balao', emoji: '🎈', label: 'Balão' },
              ],
            },
            answerId: 'ursinho',
          },
          {
            id: 'fora',
            prompt: 'Agora toque no que está fora da caixa.',
            layout: 'scene',
            scene: {
              containerEmoji: '📦',
              containerLabel: 'Caixa',
              inside: [
                { id: 'carrinho', emoji: '🚗', label: 'Carrinho' },
                { id: 'bloco', emoji: '🧱', label: 'Bloco' },
              ],
              outside: [{ id: 'estrela', emoji: '⭐', label: 'Estrela' }],
            },
            answerId: 'estrela',
          },
        ],
      },
    ],
  },
];

export const TOTAL_CHALLENGES = ACTIVITIES.reduce(
  (total, activity) => total + activity.challenges.length,
  0,
);

export function findActivity(id: string | null | undefined): Activity | undefined {
  if (!id) {
    return undefined;
  }
  return ACTIVITIES.find((activity) => activity.id === id);
}

export function findActivityChallenge(
  activityId: string | null | undefined,
  challengeId: string | null | undefined,
): ActivityChallenge | undefined {
  if (!challengeId) {
    return undefined;
  }
  return findActivity(activityId)?.challenges.find((challenge) => challenge.id === challengeId);
}
