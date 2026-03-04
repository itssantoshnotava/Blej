export interface Track {
  id: string;
  parent: string;
  isDir: boolean;
  title: string;
  album: string;
  artist: string;
  track?: number;
  year?: number;
  genre?: string;
  coverArt: string;
  size: number;
  contentType: string;
  suffix: string;
  duration: number;
  bitRate: number;
  path: string;
  playCount?: number;
  created: string;
  albumId: string;
  artistId: string;
  type: string;
  starred?: string;
}

export interface Album {
  id: string;
  name: string;
  artist: string;
  artistId: string;
  coverArt: string;
  songCount: number;
  duration: number;
  created: string;
  year?: number;
  genre?: string;
  song?: Track[];
}

export interface Artist {
  id: string;
  name: string;
  coverArt?: string;
  albumCount: number;
  artistImageUrl?: string;
  album?: Album[];
}

export interface SearchResult {
  song?: Track[];
  album?: Album[];
  artist?: Artist[];
}

export interface SubsonicResponse<T> {
  'subsonic-response': {
    status: string;
    version: string;
    type: string;
    serverVersion: string;
    [key: string]: any;
  };
}
