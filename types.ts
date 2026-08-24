/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

export interface Track {
  id: string;
  number: string;
  title: string;
  bpm: number;
  duration: string;
  vibe: string;
  keyLyrics: string;
  description: string;
  customAudioUrl?: string;
  customAudioName?: string;
  accentColor?: string;
}

export interface ArtPiece {
  id: string;
  title: string;
  medium: string;
  category: 'Cover Art' | 'Visual Concept' | 'Merch Design' | 'Stage Visual' | 'Photography';
  description: string;
  imageUrl?: string; // If user uploads an image, stores base64 data URL
  abstractTheme: {
    primaryColor: string;
    secondaryColor: string;
    patternType: 'waves' | 'grid' | 'orbit' | 'cyber' | 'lunar';
    glow: string;
  };
}

export interface BookingInquiry {
  id?: string;
  name: string;
  organization: string;
  email: string;
  phone?: string;
  eventType: 'Festival Headline' | 'Club / Venue Tour' | 'Feature / Collaboration' | 'Private Event / Showcase' | 'Sync / Licensing';
  proposedDate?: string;
  location?: string;
  offerBudget: string;
  message: string;
  submittedAt?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum Section {
  HERO = 'hero',
  ALBUM = 'album',
  ART = 'art',
  ABOUT = 'about',
  BOOKING = 'booking',
}

