export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  image?: string;
  caption?: string;
  rotation?: number;
  badge?: string;
  sticker?: 'bow' | 'star' | 'heart' | 'lily' | 'pin';
}

export interface PhotoboothItem {
  id: number;
  imagePath: string;
  caption: string;
  date?: string;
  rotation?: number;
  filterStyle?: 'sepia' | 'vintage' | 'warm' | 'polaroid';
}
