export interface VerticalProblem {
  top: number;
  bot: number;
  op: '+' | '-' | '*' | '/';
  unit?: string;
}

export interface WordProblem {
  emoji: string;
  text: string;
}

export interface FractionProblem {
  totalParts: number;
  shadedParts: number;
  shape: 'circle' | 'rectangle' | 'triangle';
  question?: string;
}

export interface PatternProblem {
  sequence: string[];
  blankIndex: number;
  answer: string;
  type: 'number' | 'shape' | 'emoji';
}



export interface VerticalSection {
  id: string;
  label: string;
  color: string;
  type: 'vertical';
  perRow: number;
  problems: VerticalProblem[];
}

export interface WordSection {
  id: string;
  label: string;
  color: string;
  type: 'word';
  problems: WordProblem[];
}

export interface FractionSection {
  id: string;
  label: string;
  color: string;
  type: 'fraction';
  perRow: number;
  problems: FractionProblem[];
}

export interface PatternSection {
  id: string;
  label: string;
  color: string;
  type: 'pattern';
  problems: PatternProblem[];
}

export type Section = VerticalSection | WordSection | FractionSection | PatternSection;

export interface Page {
  side: string;
  headerClass: string;
  sections: Section[];
}

export interface Worksheet {
  title: string;
  grade: string;
  pages: Page[];
}

export type OperationType = 'addition' | 'subtraction' | 'multiplication' | 'division' | 'fractions' | 'patterns';

function generateWorksheet(op: OperationType): Worksheet {
  switch (op) {
    case 'addition':
      return generateAddition();
    case 'subtraction':
      return generateSubtraction();
    case 'multiplication':
      return generateMultiplication();
    case 'division':
      return generateDivision();
    case 'fractions':
      return generateFractions();
    case 'patterns':
      return generatePatterns();
  }
}

function generateAddition(): Worksheet {
  const op = '+' as const;
  return {
    title: 'Addition Practice', grade: 'Grade 2',
    pages: [
      {
        side: 'Side A', headerClass: 'header-a',
        sections: [
          {
            id: 'A', label: '🔢 Section A — 1-Digit Addition', color: '#6C3AED', type: 'vertical', perRow: 10,
            problems: [
              { top: 7, bot: 5, op }, { top: 8, bot: 6, op }, { top: 9, bot: 4, op }, { top: 6, bot: 7, op },
              { top: 5, bot: 8, op }, { top: 9, bot: 9, op }, { top: 7, bot: 6, op }, { top: 8, bot: 5, op },
              { top: 6, bot: 9, op }, { top: 4, bot: 8, op }, { top: 9, bot: 3, op }, { top: 7, bot: 7, op },
              { top: 8, bot: 8, op }, { top: 5, bot: 9, op }, { top: 6, bot: 6, op }, { top: 9, bot: 7, op },
              { top: 8, bot: 4, op }, { top: 7, bot: 9, op }, { top: 3, bot: 9, op }, { top: 6, bot: 8, op },
            ],
          },
          {
            id: 'B', label: '✏️ Section B — 2-Digit Addition', color: '#0EA5E9', type: 'vertical', perRow: 8,
            problems: [
              { top: 34, bot: 27, op }, { top: 56, bot: 38, op }, { top: 45, bot: 19, op }, { top: 67, bot: 25, op },
              { top: 73, bot: 18, op }, { top: 29, bot: 43, op }, { top: 58, bot: 36, op }, { top: 41, bot: 29, op },
              { top: 86, bot: 14, op }, { top: 37, bot: 45, op }, { top: 62, bot: 29, op }, { top: 48, bot: 37, op },
              { top: 55, bot: 28, op }, { top: 39, bot: 44, op }, { top: 71, bot: 19, op }, { top: 26, bot: 57, op },
            ],
          },
          {
            id: 'C', label: '🧠 Section C — 3-Digit Addition', color: '#E11D6D', type: 'vertical', perRow: 6,
            problems: [
              { top: 345, bot: 278, op }, { top: 567, bot: 385, op }, { top: 123, bot: 489, op },
              { top: 456, bot: 367, op }, { top: 789, bot: 145, op }, { top: 234, bot: 578, op },
              { top: 612, bot: 299, op }, { top: 478, bot: 365, op }, { top: 555, bot: 287, op },
              { top: 391, bot: 429, op }, { top: 708, bot: 195, op }, { top: 263, bot: 579, op },
            ],
          },
          {
            id: 'D', label: '📖 Section D — Word Problems', color: '#F59E0B', type: 'word',
            problems: [
              { emoji: '🍎', text: 'Sarah has 45 apples. She picks 27 more from the tree. How many apples does she have now?' },
              { emoji: '📚', text: 'A library has 156 books on one shelf and 278 books on another. How many books are there in total?' },
              { emoji: '⚽', text: 'In a football match, Team A scored 38 goals this season and Team B scored 47 goals. How many goals were scored altogether?' },
            ],
          },
        ],
      },
      {
        side: 'Side B', headerClass: 'header-b',
        sections: [
          {
            id: 'E', label: '✏️ Section E — 2-Digit Addition (Carrying)', color: '#059669', type: 'vertical', perRow: 8,
            problems: [
              { top: 47, bot: 36, op }, { top: 58, bot: 27, op }, { top: 69, bot: 15, op }, { top: 38, bot: 44, op },
              { top: 76, bot: 18, op }, { top: 29, bot: 53, op }, { top: 84, bot: 19, op }, { top: 57, bot: 35, op },
              { top: 63, bot: 28, op }, { top: 45, bot: 47, op }, { top: 72, bot: 19, op }, { top: 36, bot: 56, op },
              { top: 88, bot: 14, op }, { top: 49, bot: 33, op }, { top: 67, bot: 25, op }, { top: 54, bot: 38, op },
            ],
          },
          {
            id: 'F', label: '🧠 Section F — 3-Digit Addition (Hard)', color: '#8B5CF6', type: 'vertical', perRow: 6,
            problems: [
              { top: 678, bot: 245, op }, { top: 493, bot: 318, op }, { top: 756, bot: 189, op },
              { top: 387, bot: 456, op }, { top: 594, bot: 278, op }, { top: 861, bot: 179, op },
              { top: 429, bot: 385, op }, { top: 637, bot: 298, op }, { top: 548, bot: 376, op },
              { top: 715, bot: 199, op }, { top: 362, bot: 479, op }, { top: 894, bot: 127, op },
            ],
          },
          {
            id: 'G', label: '🔥 Section G — Mixed 2 & 3-Digit', color: '#EA580C', type: 'vertical', perRow: 6,
            problems: [
              { top: 45, bot: 378, op }, { top: 567, bot: 89, op }, { top: 73, bot: 456, op },
              { top: 891, bot: 34, op }, { top: 56, bot: 789, op }, { top: 234, bot: 98, op },
              { top: 67, bot: 345, op }, { top: 678, bot: 45, op }, { top: 89, bot: 567, op },
              { top: 432, bot: 78, op }, { top: 54, bot: 689, op }, { top: 876, bot: 67, op },
            ],
          },
          {
            id: 'H', label: '🏆 Section H — Challenge Round', color: '#DC2626', type: 'vertical', perRow: 6,
            problems: [
              { top: 897, bot: 456, op }, { top: 768, bot: 589, op }, { top: 945, bot: 378, op },
              { top: 679, bot: 843, op }, { top: 856, bot: 497, op }, { top: 738, bot: 694, op },
              { top: 594, bot: 878, op }, { top: 967, bot: 345, op }, { top: 489, bot: 756, op },
              { top: 873, bot: 469, op }, { top: 658, bot: 784, op }, { top: 947, bot: 586, op },
            ],
          },
        ],
      },
    ],
  };
}

function generateSubtraction(): Worksheet {
  const op = '-' as const;
  return {
    title: 'Subtraction Practice', grade: 'Grade 2',
    pages: [
      {
        side: 'Side A', headerClass: 'header-a',
        sections: [
          {
            id: 'A', label: '🔢 Section A — 1-Digit Subtraction', color: '#0EA5E9', type: 'vertical', perRow: 10,
            problems: [
              { top: 9, bot: 3, op }, { top: 8, bot: 5, op }, { top: 7, bot: 2, op }, { top: 9, bot: 6, op },
              { top: 6, bot: 4, op }, { top: 8, bot: 3, op }, { top: 9, bot: 7, op }, { top: 7, bot: 5, op },
              { top: 8, bot: 2, op }, { top: 9, bot: 4, op }, { top: 7, bot: 3, op }, { top: 8, bot: 6, op },
              { top: 9, bot: 5, op }, { top: 6, bot: 2, op }, { top: 8, bot: 4, op }, { top: 9, bot: 8, op },
              { top: 7, bot: 4, op }, { top: 8, bot: 7, op }, { top: 9, bot: 2, op }, { top: 6, bot: 3, op },
            ],
          },
          {
            id: 'B', label: '✏️ Section B — 2-Digit Subtraction', color: '#059669', type: 'vertical', perRow: 8,
            problems: [
              { top: 54, bot: 27, op }, { top: 76, bot: 38, op }, { top: 63, bot: 19, op }, { top: 82, bot: 45, op },
              { top: 91, bot: 36, op }, { top: 70, bot: 43, op }, { top: 85, bot: 28, op }, { top: 67, bot: 39, op },
              { top: 93, bot: 47, op }, { top: 58, bot: 29, op }, { top: 74, bot: 35, op }, { top: 86, bot: 48, op },
              { top: 61, bot: 24, op }, { top: 95, bot: 57, op }, { top: 72, bot: 36, op }, { top: 83, bot: 45, op },
            ],
          },
          {
            id: 'C', label: '🧠 Section C — 3-Digit Subtraction', color: '#E11D6D', type: 'vertical', perRow: 6,
            problems: [
              { top: 567, bot: 278, op }, { top: 845, bot: 367, op }, { top: 623, bot: 189, op },
              { top: 756, bot: 348, op }, { top: 934, bot: 456, op }, { top: 812, bot: 375, op },
              { top: 701, bot: 283, op }, { top: 643, bot: 278, op }, { top: 958, bot: 479, op },
              { top: 825, bot: 367, op }, { top: 736, bot: 289, op }, { top: 914, bot: 458, op },
            ],
          },
          {
            id: 'D', label: '📖 Section D — Word Problems', color: '#F59E0B', type: 'word',
            problems: [
              { emoji: '🍎', text: 'Sarah has 85 apples. She gives away 37 apples. How many apples does she have left?' },
              { emoji: '📚', text: 'A library had 456 books. They donated 189 books. How many books remain?' },
              { emoji: '🎈', text: 'There were 93 balloons. 47 popped. How many are left?' },
            ],
          },
        ],
      },
      {
        side: 'Side B', headerClass: 'header-b',
        sections: [
          {
            id: 'E', label: '✏️ Section E — 2-Digit Subtraction (Borrowing)', color: '#8B5CF6', type: 'vertical', perRow: 8,
            problems: [
              { top: 52, bot: 27, op }, { top: 73, bot: 38, op }, { top: 61, bot: 24, op }, { top: 84, bot: 49, op },
              { top: 90, bot: 36, op }, { top: 65, bot: 28, op }, { top: 81, bot: 47, op }, { top: 56, bot: 39, op },
              { top: 72, bot: 45, op }, { top: 93, bot: 58, op }, { top: 60, bot: 33, op }, { top: 87, bot: 49, op },
              { top: 74, bot: 36, op }, { top: 51, bot: 27, op }, { top: 95, bot: 68, op }, { top: 83, bot: 45, op },
            ],
          },
          {
            id: 'F', label: '🧠 Section F — 3-Digit Subtraction (Hard)', color: '#EA580C', type: 'vertical', perRow: 6,
            problems: [
              { top: 804, bot: 357, op }, { top: 923, bot: 468, op }, { top: 710, bot: 283, op },
              { top: 856, bot: 479, op }, { top: 601, bot: 234, op }, { top: 945, bot: 578, op },
              { top: 732, bot: 365, op }, { top: 813, bot: 456, op }, { top: 500, bot: 237, op },
              { top: 967, bot: 489, op }, { top: 841, bot: 375, op }, { top: 700, bot: 324, op },
            ],
          },
          {
            id: 'G', label: '🔥 Section G — Mixed 2 & 3-Digit', color: '#DC2626', type: 'vertical', perRow: 6,
            problems: [
              { top: 456, bot: 78, op }, { top: 93, bot: 47, op }, { top: 812, bot: 345, op },
              { top: 67, bot: 29, op }, { top: 734, bot: 256, op }, { top: 85, bot: 38, op },
              { top: 900, bot: 456, op }, { top: 71, bot: 34, op }, { top: 623, bot: 178, op },
              { top: 94, bot: 57, op }, { top: 845, bot: 367, op }, { top: 76, bot: 48, op },
            ],
          },
          {
            id: 'H', label: '🏆 Section H — Challenge Round', color: '#6C3AED', type: 'vertical', perRow: 6,
            problems: [
              { top: 903, bot: 457, op }, { top: 812, bot: 568, op }, { top: 700, bot: 345, op },
              { top: 956, bot: 478, op }, { top: 841, bot: 567, op }, { top: 600, bot: 234, op },
              { top: 925, bot: 689, op }, { top: 710, bot: 356, op }, { top: 834, bot: 479, op },
              { top: 901, bot: 567, op }, { top: 750, bot: 384, op }, { top: 643, bot: 289, op },
            ],
          },
        ],
      },
    ],
  };
}

function generateMultiplication(): Worksheet {
  const op = '*' as const;
  return {
    title: 'Multiplication Practice', grade: 'Grade 2',
    pages: [
      {
        side: 'Side A', headerClass: 'header-a',
        sections: [
          {
            id: 'A', label: '🔢 Section A — Times Tables (1-5)', color: '#059669', type: 'vertical', perRow: 10,
            problems: [
              { top: 3, bot: 2, op }, { top: 4, bot: 3, op }, { top: 5, bot: 2, op }, { top: 2, bot: 4, op },
              { top: 3, bot: 5, op }, { top: 4, bot: 4, op }, { top: 5, bot: 3, op }, { top: 2, bot: 5, op },
              { top: 3, bot: 3, op }, { top: 4, bot: 5, op }, { top: 5, bot: 5, op }, { top: 2, bot: 3, op },
              { top: 3, bot: 4, op }, { top: 4, bot: 2, op }, { top: 5, bot: 4, op }, { top: 2, bot: 2, op },
              { top: 3, bot: 5, op }, { top: 4, bot: 4, op }, { top: 5, bot: 2, op }, { top: 2, bot: 5, op },
            ],
          },
          {
            id: 'B', label: '✏️ Section B — Times Tables (6-9)', color: '#6C3AED', type: 'vertical', perRow: 10,
            problems: [
              { top: 6, bot: 3, op }, { top: 7, bot: 4, op }, { top: 8, bot: 2, op }, { top: 9, bot: 3, op },
              { top: 6, bot: 5, op }, { top: 7, bot: 6, op }, { top: 8, bot: 4, op }, { top: 9, bot: 5, op },
              { top: 6, bot: 7, op }, { top: 7, bot: 8, op }, { top: 8, bot: 6, op }, { top: 9, bot: 7, op },
              { top: 6, bot: 9, op }, { top: 7, bot: 7, op }, { top: 8, bot: 8, op }, { top: 9, bot: 9, op },
              { top: 6, bot: 4, op }, { top: 7, bot: 3, op }, { top: 8, bot: 5, op }, { top: 9, bot: 6, op },
            ],
          },
          {
            id: 'C', label: '🧠 Section C — 2-Digit × 1-Digit', color: '#E11D6D', type: 'vertical', perRow: 8,
            problems: [
              { top: 12, bot: 3, op }, { top: 15, bot: 4, op }, { top: 23, bot: 2, op }, { top: 14, bot: 5, op },
              { top: 21, bot: 6, op }, { top: 18, bot: 3, op }, { top: 25, bot: 4, op }, { top: 16, bot: 7, op },
              { top: 32, bot: 3, op }, { top: 24, bot: 5, op }, { top: 19, bot: 4, op }, { top: 27, bot: 3, op },
              { top: 13, bot: 6, op }, { top: 22, bot: 4, op }, { top: 35, bot: 2, op }, { top: 28, bot: 3, op },
            ],
          },
          {
            id: 'D', label: '📖 Section D — Word Problems', color: '#F59E0B', type: 'word',
            problems: [
              { emoji: '🍎', text: 'There are 6 bags with 8 apples in each bag. How many apples are there in total?' },
              { emoji: '📚', text: 'A shelf has 4 rows of books with 12 books in each row. How many books are there?' },
              { emoji: '⚽', text: 'Each team has 9 players. If there are 7 teams, how many players are there altogether?' },
            ],
          },
        ],
      },
      {
        side: 'Side B', headerClass: 'header-b',
        sections: [
          {
            id: 'E', label: '✏️ Section E — Mixed Times Tables', color: '#0EA5E9', type: 'vertical', perRow: 10,
            problems: [
              { top: 7, bot: 8, op }, { top: 9, bot: 6, op }, { top: 4, bot: 9, op }, { top: 8, bot: 7, op },
              { top: 6, bot: 6, op }, { top: 5, bot: 9, op }, { top: 8, bot: 3, op }, { top: 7, bot: 5, op },
              { top: 9, bot: 4, op }, { top: 3, bot: 8, op }, { top: 6, bot: 8, op }, { top: 8, bot: 9, op },
              { top: 5, bot: 7, op }, { top: 9, bot: 8, op }, { top: 7, bot: 9, op }, { top: 4, bot: 6, op },
              { top: 8, bot: 5, op }, { top: 3, bot: 7, op }, { top: 6, bot: 9, op }, { top: 9, bot: 9, op },
            ],
          },
          {
            id: 'F', label: '🧠 Section F — 2-Digit × 1-Digit (Hard)', color: '#8B5CF6', type: 'vertical', perRow: 8,
            problems: [
              { top: 43, bot: 6, op }, { top: 57, bot: 4, op }, { top: 36, bot: 8, op }, { top: 64, bot: 5, op },
              { top: 78, bot: 3, op }, { top: 45, bot: 7, op }, { top: 83, bot: 4, op }, { top: 29, bot: 9, op },
              { top: 56, bot: 6, op }, { top: 72, bot: 5, op }, { top: 38, bot: 8, op }, { top: 91, bot: 3, op },
              { top: 47, bot: 7, op }, { top: 65, bot: 4, op }, { top: 84, bot: 6, op }, { top: 53, bot: 9, op },
            ],
          },
          {
            id: 'G', label: '🔥 Section G — 2-Digit × 2-Digit', color: '#EA580C', type: 'vertical', perRow: 6,
            problems: [
              { top: 12, bot: 14, op }, { top: 23, bot: 11, op }, { top: 15, bot: 13, op },
              { top: 21, bot: 12, op }, { top: 34, bot: 11, op }, { top: 13, bot: 15, op },
              { top: 22, bot: 13, op }, { top: 14, bot: 12, op }, { top: 31, bot: 14, op },
              { top: 25, bot: 11, op }, { top: 16, bot: 13, op }, { top: 24, bot: 12, op },
            ],
          },
          {
            id: 'H', label: '🏆 Section H — Challenge Round', color: '#DC2626', type: 'vertical', perRow: 6,
            problems: [
              { top: 45, bot: 23, op }, { top: 67, bot: 15, op }, { top: 38, bot: 24, op },
              { top: 56, bot: 17, op }, { top: 72, bot: 13, op }, { top: 49, bot: 21, op },
              { top: 34, bot: 26, op }, { top: 58, bot: 19, op }, { top: 63, bot: 14, op },
              { top: 47, bot: 22, op }, { top: 81, bot: 12, op }, { top: 39, bot: 25, op },
            ],
          },
        ],
      },
    ],
  };
}

function generateDivision(): Worksheet {
  return {
    title: 'Division Practice', grade: 'Grade 2',
    pages: [
      {
        side: 'Side A', headerClass: 'header-a',
        sections: [
          {
            id: 'A', label: '🍎 Section A — Sharing Equally', color: '#0EA5E9', type: 'word',
            problems: [
              { emoji: '🍪', text: 'Mom has 12 cookies. She wants to share them equally among 3 children. How many cookies does each child get?' },
              { emoji: '🖍️', text: 'There are 20 crayons to share equally among 4 friends. How many crayons does each friend get?' },
              { emoji: '🧁', text: 'A baker made 18 cupcakes and put them equally into 6 boxes. How many cupcakes are in each box?' },
            ],
          },
          {
            id: 'B', label: '🎁 Section B — Grouping', color: '#059669', type: 'word',
            problems: [
              { emoji: '🎈', text: 'There are 15 balloons. If each bunch has 5 balloons, how many bunches are there?' },
              { emoji: '📦', text: 'A shop has 24 toys. They pack 8 toys in each box. How many boxes do they need?' },
              { emoji: '🌺', text: '30 flowers are put into vases with 6 flowers each. How many vases are needed?' },
            ],
          },
          {
            id: 'C', label: '🏫 Section C — Division in School', color: '#E11D6D', type: 'word',
            problems: [
              { emoji: '📚', text: 'A teacher has 28 books to give equally to 7 students. How many books does each student get?' },
              { emoji: '✏️', text: 'There are 36 pencils shared equally among 9 children. How many pencils does each child get?' },
              { emoji: '📝', text: '45 stickers are divided equally among 5 groups. How many stickers does each group get?' },
            ],
          },
          {
            id: 'D', label: '🍕 Section D — Food Sharing', color: '#F59E0B', type: 'word',
            problems: [
              { emoji: '🍕', text: 'A pizza is cut into 8 slices. If 2 children share it equally, how many slices does each child get?' },
              { emoji: '🍬', text: 'Grandma has 40 candies. She divides them equally among 8 grandchildren. How many candies does each get?' },
              { emoji: '🍌', text: 'There are 21 bananas to share equally among 7 monkeys. How many bananas does each monkey get?' },
            ],
          },
        ],
      },
      {
        side: 'Side B', headerClass: 'header-b',
        sections: [
          {
            id: 'E', label: '🏠 Section E — Division at Home', color: '#8B5CF6', type: 'word',
            problems: [
              { emoji: '🧦', text: 'Mom washed 16 socks. She makes pairs of 2. How many pairs are there?' },
              { emoji: '🥚', text: 'There are 24 eggs. If each carton holds 6 eggs, how many cartons are needed?' },
              { emoji: '🪴', text: 'Dad has 32 seeds. He plants 4 seeds in each pot. How many pots does he need?' },
            ],
          },
          {
            id: 'F', label: '🎮 Section F — Fun Division', color: '#EA580C', type: 'word',
            problems: [
              { emoji: '⚽', text: '27 children want to play football. Each team needs 9 players. How many teams can be formed?' },
              { emoji: '🎵', text: 'A music class has 35 students. The teacher makes groups of 7. How many groups are there?' },
              { emoji: '🎨', text: '42 paintbrushes are shared equally among 6 tables. How many brushes on each table?' },
            ],
          },
          {
            id: 'G', label: '🌍 Section G — Division Adventures', color: '#DC2626', type: 'word',
            problems: [
              { emoji: '🚗', text: '48 people need to travel by car. Each car holds 4 people. How many cars are needed?' },
              { emoji: '🐠', text: 'An aquarium has 56 fish in 8 tanks equally. How many fish are in each tank?' },
              { emoji: '🌟', text: 'A teacher gives out 54 stars equally to 9 students. How many stars does each student get?' },
            ],
          },
          {
            id: 'H', label: '🏆 Section H — Challenge Problems', color: '#6C3AED', type: 'word',
            problems: [
              { emoji: '🎂', text: 'A bakery made 72 muffins. They put 8 muffins in each box. How many boxes did they fill?' },
              { emoji: '📖', text: 'A library received 81 new books. They placed 9 books on each shelf. How many shelves were used?' },
              { emoji: '🏅', text: '96 medals are shared equally among 8 schools. How many medals does each school get?' },
            ],
          },
        ],
      },
    ],
  };
}

function generateFractions(): Worksheet {
  return {
    title: 'Fractions Practice', grade: 'Grade 2',
    pages: [
      {
        side: 'Side A', headerClass: 'header-a',
        sections: [
          {
            id: 'A', label: '🟡 Section A — Colour the Fraction (Circles)', color: '#6C3AED', type: 'fraction', perRow: 6,
            problems: [
              { totalParts: 2, shadedParts: 1, shape: 'circle', question: 'Colour 1/2' },
              { totalParts: 4, shadedParts: 1, shape: 'circle', question: 'Colour 1/4' },
              { totalParts: 4, shadedParts: 2, shape: 'circle', question: 'Colour 2/4' },
              { totalParts: 4, shadedParts: 3, shape: 'circle', question: 'Colour 3/4' },
              { totalParts: 3, shadedParts: 1, shape: 'circle', question: 'Colour 1/3' },
              { totalParts: 3, shadedParts: 2, shape: 'circle', question: 'Colour 2/3' },
              { totalParts: 8, shadedParts: 3, shape: 'circle', question: 'Colour 3/8' },
              { totalParts: 8, shadedParts: 5, shape: 'circle', question: 'Colour 5/8' },
              { totalParts: 6, shadedParts: 2, shape: 'circle', question: 'Colour 2/6' },
              { totalParts: 6, shadedParts: 4, shape: 'circle', question: 'Colour 4/6' },
              { totalParts: 2, shadedParts: 2, shape: 'circle', question: 'Colour 2/2' },
              { totalParts: 8, shadedParts: 1, shape: 'circle', question: 'Colour 1/8' },
            ],
          },
          {
            id: 'B', label: '🟦 Section B — Colour the Fraction (Rectangles)', color: '#0EA5E9', type: 'fraction', perRow: 6,
            problems: [
              { totalParts: 2, shadedParts: 1, shape: 'rectangle', question: 'Colour 1/2' },
              { totalParts: 4, shadedParts: 1, shape: 'rectangle', question: 'Colour 1/4' },
              { totalParts: 4, shadedParts: 3, shape: 'rectangle', question: 'Colour 3/4' },
              { totalParts: 3, shadedParts: 1, shape: 'rectangle', question: 'Colour 1/3' },
              { totalParts: 3, shadedParts: 2, shape: 'rectangle', question: 'Colour 2/3' },
              { totalParts: 6, shadedParts: 3, shape: 'rectangle', question: 'Colour 3/6' },
              { totalParts: 8, shadedParts: 4, shape: 'rectangle', question: 'Colour 4/8' },
              { totalParts: 8, shadedParts: 6, shape: 'rectangle', question: 'Colour 6/8' },
              { totalParts: 5, shadedParts: 2, shape: 'rectangle', question: 'Colour 2/5' },
              { totalParts: 5, shadedParts: 4, shape: 'rectangle', question: 'Colour 4/5' },
              { totalParts: 6, shadedParts: 1, shape: 'rectangle', question: 'Colour 1/6' },
              { totalParts: 4, shadedParts: 2, shape: 'rectangle', question: 'Colour 2/4' },
            ],
          },
          {
            id: 'C', label: '✍️ Section C — Write the Fraction', color: '#E11D6D', type: 'fraction', perRow: 6,
            problems: [
              { totalParts: 4, shadedParts: 1, shape: 'circle' },
              { totalParts: 3, shadedParts: 2, shape: 'rectangle' },
              { totalParts: 2, shadedParts: 1, shape: 'circle' },
              { totalParts: 6, shadedParts: 3, shape: 'rectangle' },
              { totalParts: 8, shadedParts: 5, shape: 'circle' },
              { totalParts: 4, shadedParts: 3, shape: 'rectangle' },
              { totalParts: 3, shadedParts: 1, shape: 'circle' },
              { totalParts: 8, shadedParts: 2, shape: 'rectangle' },
              { totalParts: 6, shadedParts: 5, shape: 'circle' },
              { totalParts: 5, shadedParts: 3, shape: 'rectangle' },
              { totalParts: 4, shadedParts: 2, shape: 'circle' },
              { totalParts: 2, shadedParts: 1, shape: 'rectangle' },
            ],
          },
          {
            id: 'D', label: '📖 Section D — Fraction Word Problems', color: '#F59E0B', type: 'word',
            problems: [
              { emoji: '🍕', text: 'A pizza is cut into 4 equal slices. Ravi eats 1 slice. What fraction of the pizza did he eat?' },
              { emoji: '🎂', text: 'A cake is cut into 8 equal pieces. 3 pieces are eaten. What fraction of the cake is left?' },
              { emoji: '🖍️', text: 'A box has 6 crayons. 2 are red. What fraction of the crayons are red?' },
            ],
          },
        ],
      },
      {
        side: 'Side B', headerClass: 'header-b',
        sections: [
          {
            id: 'E', label: '🔵 Section E — Identify the Fraction (Circles)', color: '#059669', type: 'fraction', perRow: 6,
            problems: [
              { totalParts: 2, shadedParts: 1, shape: 'circle' },
              { totalParts: 4, shadedParts: 2, shape: 'circle' },
              { totalParts: 3, shadedParts: 1, shape: 'circle' },
              { totalParts: 8, shadedParts: 3, shape: 'circle' },
              { totalParts: 6, shadedParts: 4, shape: 'circle' },
              { totalParts: 4, shadedParts: 1, shape: 'circle' },
              { totalParts: 8, shadedParts: 7, shape: 'circle' },
              { totalParts: 3, shadedParts: 2, shape: 'circle' },
              { totalParts: 6, shadedParts: 2, shape: 'circle' },
              { totalParts: 5, shadedParts: 3, shape: 'circle' },
              { totalParts: 4, shadedParts: 4, shape: 'circle' },
              { totalParts: 8, shadedParts: 6, shape: 'circle' },
            ],
          },
          {
            id: 'F', label: '🟩 Section F — Identify the Fraction (Rectangles)', color: '#8B5CF6', type: 'fraction', perRow: 6,
            problems: [
              { totalParts: 3, shadedParts: 1, shape: 'rectangle' },
              { totalParts: 5, shadedParts: 2, shape: 'rectangle' },
              { totalParts: 4, shadedParts: 3, shape: 'rectangle' },
              { totalParts: 6, shadedParts: 5, shape: 'rectangle' },
              { totalParts: 8, shadedParts: 4, shape: 'rectangle' },
              { totalParts: 2, shadedParts: 1, shape: 'rectangle' },
              { totalParts: 5, shadedParts: 4, shape: 'rectangle' },
              { totalParts: 3, shadedParts: 3, shape: 'rectangle' },
              { totalParts: 8, shadedParts: 2, shape: 'rectangle' },
              { totalParts: 6, shadedParts: 3, shape: 'rectangle' },
              { totalParts: 4, shadedParts: 1, shape: 'rectangle' },
              { totalParts: 5, shadedParts: 5, shape: 'rectangle' },
            ],
          },
          {
            id: 'G', label: '🔥 Section G — Mixed Shapes', color: '#EA580C', type: 'fraction', perRow: 6,
            problems: [
              { totalParts: 4, shadedParts: 2, shape: 'circle' },
              { totalParts: 3, shadedParts: 1, shape: 'rectangle' },
              { totalParts: 6, shadedParts: 3, shape: 'circle' },
              { totalParts: 8, shadedParts: 5, shape: 'rectangle' },
              { totalParts: 2, shadedParts: 1, shape: 'circle' },
              { totalParts: 5, shadedParts: 3, shape: 'rectangle' },
              { totalParts: 8, shadedParts: 4, shape: 'circle' },
              { totalParts: 4, shadedParts: 3, shape: 'rectangle' },
              { totalParts: 3, shadedParts: 2, shape: 'circle' },
              { totalParts: 6, shadedParts: 1, shape: 'rectangle' },
              { totalParts: 5, shadedParts: 4, shape: 'circle' },
              { totalParts: 4, shadedParts: 1, shape: 'rectangle' },
            ],
          },
          {
            id: 'H', label: '🏆 Section H — Fraction Challenge', color: '#DC2626', type: 'word',
            problems: [
              { emoji: '🍫', text: 'A chocolate bar has 8 pieces. You ate 3 pieces. What fraction is left? Draw the chocolate bar and shade the eaten pieces.' },
              { emoji: '🎨', text: 'Draw a circle. Divide it into 6 equal parts. Colour 4 parts. Write the fraction you coloured.' },
              { emoji: '🏠', text: 'A garden has 10 flowers. 3 are roses and the rest are sunflowers. What fraction are roses? What fraction are sunflowers?' },
            ],
          },
        ],
      },
    ],
  };
}

function generatePatterns(): Worksheet {
  return {
    title: 'Patterns Practice', grade: 'Grade 2',
    pages: [
      {
        side: 'Side A', headerClass: 'header-a',
        sections: [
          {
            id: 'A', label: '🔢 Section A — Number Patterns (Find Next)', color: '#6C3AED', type: 'pattern',
            problems: [
              { sequence: ['2', '4', '6', '8', '?'], blankIndex: 4, answer: '10', type: 'number' },
              { sequence: ['5', '10', '15', '20', '?'], blankIndex: 4, answer: '25', type: 'number' },
              { sequence: ['3', '6', '9', '12', '?'], blankIndex: 4, answer: '15', type: 'number' },
              { sequence: ['10', '20', '30', '40', '?'], blankIndex: 4, answer: '50', type: 'number' },
              { sequence: ['1', '3', '5', '7', '?'], blankIndex: 4, answer: '9', type: 'number' },
              { sequence: ['4', '8', '12', '16', '?'], blankIndex: 4, answer: '20', type: 'number' },
              { sequence: ['7', '14', '21', '28', '?'], blankIndex: 4, answer: '35', type: 'number' },
              { sequence: ['11', '22', '33', '44', '?'], blankIndex: 4, answer: '55', type: 'number' },
            ],
          },
          {
            id: 'B', label: '🔙 Section B — Number Patterns (Find Missing)', color: '#0EA5E9', type: 'pattern',
            problems: [
              { sequence: ['2', '?', '6', '8', '10'], blankIndex: 1, answer: '4', type: 'number' },
              { sequence: ['5', '10', '?', '20', '25'], blankIndex: 2, answer: '15', type: 'number' },
              { sequence: ['?', '6', '9', '12', '15'], blankIndex: 0, answer: '3', type: 'number' },
              { sequence: ['10', '?', '30', '40', '50'], blankIndex: 1, answer: '20', type: 'number' },
              { sequence: ['8', '16', '?', '32', '40'], blankIndex: 2, answer: '24', type: 'number' },
              { sequence: ['?', '12', '18', '24', '30'], blankIndex: 0, answer: '6', type: 'number' },
              { sequence: ['9', '?', '27', '36', '45'], blankIndex: 1, answer: '18', type: 'number' },
              { sequence: ['15', '30', '?', '60', '75'], blankIndex: 2, answer: '45', type: 'number' },
            ],
          },
          {
            id: 'C', label: '🎨 Section C — Shape Patterns', color: '#E11D6D', type: 'pattern',
            problems: [
              { sequence: ['🔴', '🔵', '🔴', '🔵', '?'], blankIndex: 4, answer: '🔴', type: 'shape' },
              { sequence: ['⬛', '⬛', '⬜', '⬛', '⬛', '?'], blankIndex: 5, answer: '⬜', type: 'shape' },
              { sequence: ['🔺', '🔵', '🔺', '🔵', '?'], blankIndex: 4, answer: '🔺', type: 'shape' },
              { sequence: ['🟢', '🟡', '🔴', '🟢', '🟡', '?'], blankIndex: 5, answer: '🔴', type: 'shape' },
              { sequence: ['⭐', '⭐', '🌙', '⭐', '⭐', '?'], blankIndex: 5, answer: '🌙', type: 'shape' },
              { sequence: ['🔷', '🔶', '🔷', '🔶', '?'], blankIndex: 4, answer: '🔷', type: 'shape' },
              { sequence: ['🟣', '🟣', '🟠', '🟠', '🟣', '🟣', '?', '?'], blankIndex: 6, answer: '🟠', type: 'shape' },
              { sequence: ['🔴', '🔵', '🟢', '🔴', '🔵', '?'], blankIndex: 5, answer: '🟢', type: 'shape' },
            ],
          },
          {
            id: 'D', label: '📖 Section D — Pattern Word Problems', color: '#F59E0B', type: 'word',
            problems: [
              { emoji: '🔢', text: 'Riya wrote: 2, 4, 6, 8, __, __. What are the next two numbers? What rule is she using?' },
              { emoji: '🎨', text: 'A necklace has beads: Red, Blue, Red, Blue, Red, ___. What colour comes next? Draw the pattern.' },
              { emoji: '🏠', text: 'Houses on a street are numbered 5, 10, 15, 20, ___. What is the next house number? What is the pattern rule?' },
            ],
          },
        ],
      },
      {
        side: 'Side B', headerClass: 'header-b',
        sections: [
          {
            id: 'E', label: '⬇️ Section E — Decreasing Patterns', color: '#059669', type: 'pattern',
            problems: [
              { sequence: ['20', '18', '16', '14', '?'], blankIndex: 4, answer: '12', type: 'number' },
              { sequence: ['50', '45', '40', '35', '?'], blankIndex: 4, answer: '30', type: 'number' },
              { sequence: ['30', '27', '24', '21', '?'], blankIndex: 4, answer: '18', type: 'number' },
              { sequence: ['100', '90', '80', '70', '?'], blankIndex: 4, answer: '60', type: 'number' },
              { sequence: ['25', '20', '15', '?', '5'], blankIndex: 3, answer: '10', type: 'number' },
              { sequence: ['36', '30', '24', '?', '12'], blankIndex: 3, answer: '18', type: 'number' },
              { sequence: ['?', '40', '35', '30', '25'], blankIndex: 0, answer: '45', type: 'number' },
              { sequence: ['48', '?', '32', '24', '16'], blankIndex: 1, answer: '40', type: 'number' },
            ],
          },
          {
            id: 'F', label: '🎯 Section F — Emoji Patterns', color: '#8B5CF6', type: 'pattern',
            problems: [
              { sequence: ['🍎', '🍊', '🍎', '🍊', '?'], blankIndex: 4, answer: '🍎', type: 'emoji' },
              { sequence: ['🐶', '🐱', '🐶', '🐱', '🐶', '?'], blankIndex: 5, answer: '🐱', type: 'emoji' },
              { sequence: ['🌸', '🌸', '🌻', '🌸', '🌸', '?'], blankIndex: 5, answer: '🌻', type: 'emoji' },
              { sequence: ['🚗', '🚌', '🚗', '🚌', '?'], blankIndex: 4, answer: '🚗', type: 'emoji' },
              { sequence: ['🎵', '🎵', '🎶', '🎶', '🎵', '🎵', '?', '?'], blankIndex: 6, answer: '🎶', type: 'emoji' },
              { sequence: ['🌈', '☀️', '🌈', '☀️', '🌈', '?'], blankIndex: 5, answer: '☀️', type: 'emoji' },
              { sequence: ['🍇', '🍓', '🍉', '🍇', '🍓', '?'], blankIndex: 5, answer: '🍉', type: 'emoji' },
              { sequence: ['🐸', '🐸', '🦋', '🐸', '🐸', '?'], blankIndex: 5, answer: '🦋', type: 'emoji' },
            ],
          },
          {
            id: 'G', label: '🔥 Section G — Skip Counting Patterns', color: '#EA580C', type: 'pattern',
            problems: [
              { sequence: ['3', '6', '9', '?', '?'], blankIndex: 3, answer: '12', type: 'number' },
              { sequence: ['4', '8', '12', '?', '?'], blankIndex: 3, answer: '16', type: 'number' },
              { sequence: ['6', '12', '18', '?', '?'], blankIndex: 3, answer: '24', type: 'number' },
              { sequence: ['7', '14', '21', '?', '?'], blankIndex: 3, answer: '28', type: 'number' },
              { sequence: ['9', '18', '27', '?', '?'], blankIndex: 3, answer: '36', type: 'number' },
              { sequence: ['8', '16', '24', '?', '?'], blankIndex: 3, answer: '32', type: 'number' },
              { sequence: ['12', '24', '36', '?', '?'], blankIndex: 3, answer: '48', type: 'number' },
              { sequence: ['15', '30', '45', '?', '?'], blankIndex: 3, answer: '60', type: 'number' },
            ],
          },
          {
            id: 'H', label: '🏆 Section H — Challenge Patterns', color: '#DC2626', type: 'pattern',
            problems: [
              { sequence: ['1', '2', '4', '7', '11', '?'], blankIndex: 5, answer: '16', type: 'number' },
              { sequence: ['1', '1', '2', '3', '5', '?'], blankIndex: 5, answer: '8', type: 'number' },
              { sequence: ['2', '4', '8', '16', '?'], blankIndex: 4, answer: '32', type: 'number' },
              { sequence: ['1', '4', '9', '16', '?'], blankIndex: 4, answer: '25', type: 'number' },
              { sequence: ['🔴', '🔵', '🔵', '🔴', '🔵', '🔵', '?'], blankIndex: 6, answer: '🔴', type: 'shape' },
              { sequence: ['100', '81', '64', '49', '?'], blankIndex: 4, answer: '36', type: 'number' },
              { sequence: ['🍎', '🍊', '🍊', '🍎', '🍊', '🍊', '🍊', '?'], blankIndex: 7, answer: '🍎', type: 'emoji' },
              { sequence: ['3', '5', '9', '15', '23', '?'], blankIndex: 5, answer: '33', type: 'number' },
            ],
          },
        ],
      },
    ],
  };
}


export { generateWorksheet };
