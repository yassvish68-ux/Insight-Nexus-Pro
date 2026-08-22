export interface QuizOption {
  id: string;
  label: string;
  imageUrl: string;
  value: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  subtitle: string;
  options: QuizOption[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Which living room speaks to you most?',
    subtitle: 'Choose the space that feels like home',
    options: [
      { id: 'q1a', label: 'Clean & Airy', imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&q=80', value: 'modern-minimalist' },
      { id: 'q1b', label: 'Cozy & Warm', imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80', value: 'scandinavian' },
      { id: 'q1c', label: 'Bold & Eclectic', imageUrl: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=400&q=80', value: 'boho' },
      { id: 'q1d', label: 'Raw & Urban', imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&q=80', value: 'industrial' },
    ],
  },
  {
    id: 'q2',
    question: 'What\'s your ideal color palette?',
    subtitle: 'Pick the tones that resonate with you',
    options: [
      { id: 'q2a', label: 'Neutrals & Whites', imageUrl: 'https://images.unsplash.com/photo-1615529179035-e760f6a2dcee?w=400&q=80', value: 'modern-minimalist' },
      { id: 'q2b', label: 'Warm Earthy Tones', imageUrl: 'https://images.unsplash.com/photo-1572096236264-3fe0e3fb9a58?w=400&q=80', value: 'japandi' },
      { id: 'q2c', label: 'Vibrant & Rich', imageUrl: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=400&q=80', value: 'boho' },
      { id: 'q2d', label: 'Moody & Dark', imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80', value: 'industrial' },
    ],
  },
  {
    id: 'q3',
    question: 'Which material do you love most?',
    subtitle: 'What textures draw you in?',
    options: [
      { id: 'q3a', label: 'Smooth Concrete & Glass', imageUrl: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&q=80', value: 'modern-minimalist' },
      { id: 'q3b', label: 'Light Oak & Linen', imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80', value: 'scandinavian' },
      { id: 'q3c', label: 'Walnut & Leather', imageUrl: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&q=80', value: 'mid-century' },
      { id: 'q3d', label: 'Rattan & Cotton', imageUrl: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=400&q=80', value: 'boho' },
    ],
  },
  {
    id: 'q4',
    question: 'Your ideal bedroom feels like...',
    subtitle: 'Where you sleep should feel like a sanctuary',
    options: [
      { id: 'q4a', label: 'A hotel retreat', imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&q=80', value: 'modern-minimalist' },
      { id: 'q4b', label: 'A forest cabin', imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80', value: 'scandinavian' },
      { id: 'q4c', label: 'A zen retreat', imageUrl: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=400&q=80', value: 'japandi' },
      { id: 'q4d', label: 'A boho haven', imageUrl: 'https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=400&q=80', value: 'boho' },
    ],
  },
  {
    id: 'q5',
    question: 'Which word describes your home vibe?',
    subtitle: 'The feeling you want every day',
    options: [
      { id: 'q5a', label: 'Elegant', imageUrl: 'https://images.unsplash.com/photo-1616627561839-074385245ff6?w=400&q=80', value: 'modern-minimalist' },
      { id: 'q5b', label: 'Cozy', imageUrl: 'https://images.unsplash.com/photo-1513506003901-1e6a35fb4bdd?w=400&q=80', value: 'scandinavian' },
      { id: 'q5c', label: 'Adventurous', imageUrl: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=400&q=80', value: 'boho' },
      { id: 'q5d', label: 'Serene', imageUrl: 'https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=400&q=80', value: 'japandi' },
    ],
  },
];

export function calculateStyle(answers: string[]): string {
  const counts: Record<string, number> = {};
  answers.forEach(a => { counts[a] = (counts[a] || 0) + 1; });
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  if (!top) return 'modern-minimalist';
  const map: Record<string, string> = {
    'modern-minimalist': 'Modern Minimalist',
    'scandinavian': 'Scandinavian',
    'industrial': 'Industrial',
    'boho': 'Bohemian',
    'japandi': 'Japandi',
    'mid-century': 'Mid-Century Modern',
  };
  return map[top[0]] || 'Modern Minimalist';
}
