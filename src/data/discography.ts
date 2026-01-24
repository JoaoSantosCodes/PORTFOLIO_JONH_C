/**
 * Discography Data
 * 
 * Centralized discography and music data.
 */

export interface Track {
  title: string;
  duration: string;
  spotifyUrl?: string;
  soundcloudUrl?: string;
}

export interface Album {
  title: string;
  year: string;
  tracks: Track[];
  coverImage?: string;
}

/**
 * Albums list
 */
export const albums: Album[] = [
  {
    title: 'Trilhas Digitais',
    year: '2024',
    tracks: [
      {
        title: 'Código e Melodia',
        duration: '3:45',
        spotifyUrl: 'https://spotify.com',
        soundcloudUrl: 'https://soundcloud.com',
      },
    ],
  },
];
