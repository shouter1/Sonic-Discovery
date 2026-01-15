
export interface Song {
  title: string;
  artist: string;
  album?: string;
  year?: string;
  genre: string;
  reason: string;
  songSimilarity: number; // 1-100: How much the track sounds like the input song
  artistSimilarity: number; // 1-100: How much the artist's style matches the input artist
  spotifyUrl: string;
}

export interface RecommendationResponse {
  inputSong: {
    title: string;
    artist: string;
  };
  sameArtist: Song[];
  differentArtist: Song[];
  crossGenre: Song[];
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
