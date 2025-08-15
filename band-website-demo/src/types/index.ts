// Common types for band website
export interface Album {
  id: string;
  title: string;
  releaseDate: Date;
  coverImage: string;
  description?: string;
  tracks?: Track[];
}

export interface Track {
  id: string;
  title: string;
  duration: number;
  albumId: string;
  streamingLinks?: StreamingLinks;
}

export interface Show {
  id: string;
  date: Date;
  venue: string;
  city: string;
  country: string;
  ticketUrl?: string;
  soldOut?: boolean;
}

export interface StreamingLinks {
  spotify?: string;
  apple?: string;
  youtube?: string;
  bandcamp?: string;
}

export interface BandMember {
  id: string;
  name: string;
  instrument: string;
  bio?: string;
  image?: string;
}

export interface SocialLinks {
  instagram?: string;
  twitter?: string;
  facebook?: string;
  youtube?: string;
  spotify?: string;
  apple?: string;
  bandcamp?: string;
}