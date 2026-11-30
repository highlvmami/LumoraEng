export type Topic = { id: string; title: string; emoji: string; color: string };

export const TOPICS: Topic[] = [
  { id: 'people', title: 'İnsanlar ve Aile', emoji: '👨‍👩‍👧', color: '#F59E0B' },
  { id: 'body', title: 'Vücut ve Sağlık', emoji: '🩺', color: '#EF4444' },
  { id: 'food', title: 'Yiyecek ve İçecek', emoji: '🍎', color: '#F97316' },
  { id: 'home', title: 'Ev ve Eşyalar', emoji: '🏠', color: '#A16207' },
  { id: 'places', title: 'Şehir ve Yerler', emoji: '🏙️', color: '#0EA5E9' },
  { id: 'travel', title: 'Seyahat ve Ulaşım', emoji: '✈️', color: '#06B6D4' },
  { id: 'work', title: 'İş ve Para', emoji: '💼', color: '#64748B' },
  { id: 'school', title: 'Eğitim ve Bilim', emoji: '🎓', color: '#6366F1' },
  { id: 'nature', title: 'Doğa ve Hava', emoji: '🌿', color: '#16A34A' },
  { id: 'time', title: 'Zaman ve Sayılar', emoji: '⏰', color: '#8B5CF6' },
  { id: 'feelings', title: 'Duygular ve Karakter', emoji: '💛', color: '#EAB308' },
  { id: 'media', title: 'İletişim ve Teknoloji', emoji: '📱', color: '#3B82F6' },
  { id: 'free', title: 'Spor ve Eğlence', emoji: '⚽', color: '#10B981' },
  { id: 'society', title: 'Toplum ve Hukuk', emoji: '🏛️', color: '#78716C' },
  { id: 'actions', title: 'Günlük Fiiller', emoji: '🏃', color: '#EC4899' },
  { id: 'describe', title: 'Tanımlar ve Nitelikler', emoji: '🎨', color: '#D946EF' },
  { id: 'grammar', title: 'Bağlaçlar ve Edatlar', emoji: '🔗', color: '#14B8A6' },
  { id: 'ideas', title: 'Soyut Kavramlar', emoji: '💡', color: '#F43F5E' },
  { id: 'other', title: 'Diğer', emoji: '📚', color: '#94A3B8' },
];

export const topicById = (id: string) => TOPICS.find((t) => t.id === id) ?? TOPICS[TOPICS.length - 1];
