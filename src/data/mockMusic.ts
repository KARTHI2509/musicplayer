export interface LyricLine {
  time: number; // in seconds
  text: string;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  audioUrl: string;
  duration: number; // in seconds
  genre: string;
  trending: boolean;
  plays: number;
  lyrics: LyricLine[];
}

export interface Artist {
  id: string;
  name: string;
  avatarUrl: string;
  bio: string;
  followers: number;
  genres: string[];
}

export interface Album {
  id: string;
  title: string;
  artistId: string;
  artistName: string;
  coverUrl: string;
  releaseYear: number;
  songs: string[]; // Song IDs
}

export const mockArtists: Artist[] = [
  {
    id: "neon-dreamer",
    name: "Neon Dreamer",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
    bio: "Pioneering the synthetic soundscapes of Neo-Tokyo. Merging 80s arcade vibes with modern sub-bass design.",
    followers: 1245000,
    genres: ["Synthwave", "Cyberpunk", "Retrowave"]
  },
  {
    id: "starlight-protocol",
    name: "Starlight Protocol",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
    bio: "Deep space transmission logic. Cosmic melodies overlaying hard-hitting breakbeats and stellar synths.",
    followers: 890000,
    genres: ["Space Ambient", "Downtempo", "Breakbeat"]
  },
  {
    id: "lofi-spectre",
    name: "Lofi Spectre",
    avatarUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300&auto=format&fit=crop&q=80",
    bio: "Spooky jazz chords, dusty vinyl crackles, and late-night nostalgic warmth.",
    followers: 2150000,
    genres: ["Lofi Hip Hop", "Chillhop", "Jazz Hop"]
  },
  {
    id: "quantum-velocity",
    name: "Quantum Velocity",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80",
    bio: "High-octane electronic orchestrations for high-speed racing through neural pathways.",
    followers: 430000,
    genres: ["Drum & Bass", "Neurofunk", "Electro"]
  }
];

export const mockAlbums: Album[] = [
  {
    id: "neon-genesis",
    title: "Neon Genesis",
    artistId: "neon-dreamer",
    artistName: "Neon Dreamer",
    coverUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&auto=format&fit=crop&q=80",
    releaseYear: 2026,
    songs: ["song-1", "song-4", "song-7"]
  },
  {
    id: "stellar-wind",
    title: "Stellar Wind",
    artistId: "starlight-protocol",
    artistName: "Starlight Protocol",
    coverUrl: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=500&auto=format&fit=crop&q=80",
    releaseYear: 2025,
    songs: ["song-2", "song-5", "song-8"]
  },
  {
    id: "dusty-cassettes",
    title: "Dusty Cassettes",
    artistId: "lofi-spectre",
    artistName: "Lofi Spectre",
    coverUrl: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=500&auto=format&fit=crop&q=80",
    releaseYear: 2024,
    songs: ["song-3", "song-6"]
  }
];

export const mockSongs: Song[] = [
  {
    id: "song-1",
    title: "Cybernetic Moonlight",
    artist: "Neon Dreamer",
    album: "Neon Genesis",
    coverUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&auto=format&fit=crop&q=80",
    audioUrl: "https://mdn.github.io/webaudio-examples/audio-analyser/viper.mp3",
    duration: 154,
    genre: "Synthwave",
    trending: true,
    plays: 1254300,
    lyrics: [
      { time: 0, text: "[Instrumental Intro - Pulsing Synths]" },
      { time: 10, text: "Lost inside the cyber grid, searching for a trace" },
      { time: 20, text: "Virtual rain is falling down, washing off your face" },
      { time: 30, text: "Underneath the neon neon skies, we find our escape" },
      { time: 40, text: "In this cybernetic oasis, there is no mistake" },
      { time: 50, text: "[Chorus]" },
      { time: 51, text: "Take me to the pulse wave, ride the digital light" },
      { time: 61, text: "We can leave the real world, vanish in the night" },
      { time: 71, text: "Hold onto the signal, let the frequency play" },
      { time: 81, text: "In the cybernetic oasis, we will fly away" }
    ]
  },
  {
    id: "song-2",
    title: "Aria Lead",
    artist: "Starlight Protocol",
    album: "Stellar Wind",
    coverUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80",
    audioUrl: "https://mdn.github.io/webaudio-examples/audio-basics/outfoxing.mp3",
    duration: 167,
    genre: "Space Ambient",
    trending: true,
    plays: 987500,
    lyrics: [
      { time: 0, text: "[Instrumental - Ambient Swells]" },
      { time: 15, text: "Floating past the rings of Saturn, drifting all alone" },
      { time: 30, text: "Every beacon in the dark is calling for a home" },
      { time: 45, text: "Catch the retro cascade, feel the orbit bend" }
    ]
  },
  {
    id: "song-3",
    title: "Data Bass",
    artist: "Lofi Spectre",
    album: "Dusty Cassettes",
    coverUrl: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=500&auto=format&fit=crop&q=80",
    audioUrl: "https://mdn.github.io/webaudio-examples/multi-track/leadguitar.mp3",
    duration: 142,
    genre: "Lofi Hip Hop",
    trending: false,
    plays: 2450100,
    lyrics: [
      { time: 0, text: "[Dusty Vinyl Crackles - Heavy Sub-Bass]" },
      { time: 15, text: "Chilled coffee on the window, morning starting slow" },
      { time: 30, text: "Watching traffic down below, nowhere else to go" }
    ]
  },
  {
    id: "song-4",
    title: "Neural Beats",
    artist: "Neon Dreamer",
    album: "Neon Genesis",
    coverUrl: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=500&auto=format&fit=crop&q=80",
    audioUrl: "https://mdn.github.io/webaudio-examples/multi-track/bassguitar.mp3",
    duration: 178,
    genre: "Synthwave",
    trending: true,
    plays: 852900,
    lyrics: [
      { time: 0, text: "[Heavy Electro Drum Beat Loop]" },
      { time: 15, text: "Running down neon alleys, raindrops made of code" },
      { time: 30, text: "Information highway, a never-ending road" }
    ]
  },
  {
    id: "song-5",
    title: "Digital Overture",
    artist: "Starlight Protocol",
    album: "Stellar Wind",
    coverUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500&auto=format&fit=crop&q=80",
    audioUrl: "https://mdn.github.io/webaudio-examples/multi-track/drums.mp3",
    duration: 188,
    genre: "Space Ambient",
    trending: false,
    plays: 432100,
    lyrics: [
      { time: 0, text: "[Grand Synthesized Brass Swells]" },
      { time: 15, text: "Can you hear the voice bouncing off the virtual wall?" }
    ]
  },
  {
    id: "song-6",
    title: "Suborbital Drift",
    artist: "Lofi Spectre",
    album: "Dusty Cassettes",
    coverUrl: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=500&auto=format&fit=crop&q=80",
    audioUrl: "https://mdn.github.io/webaudio-examples/multi-track/horns.mp3",
    duration: 162,
    genre: "Lofi Hip Hop",
    trending: false,
    plays: 1102000,
    lyrics: [
      { time: 0, text: "[Deep Bass Resonance Loop]" }
    ]
  },
  {
    id: "song-7",
    title: "Neural Link",
    artist: "Neon Dreamer",
    album: "Neon Genesis",
    coverUrl: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=500&auto=format&fit=crop&q=80",
    audioUrl: "https://mdn.github.io/webaudio-examples/audio-basics/outfoxing.mp3",
    duration: 135,
    genre: "Cyberpunk",
    trending: true,
    plays: 1754000,
    lyrics: [
      { time: 0, text: "[Pulsing Arpeggiator Lead]" }
    ]
  },
  {
    id: "song-8",
    title: "Supernova",
    artist: "Starlight Protocol",
    album: "Stellar Wind",
    coverUrl: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=500&auto=format&fit=crop&q=80",
    audioUrl: "https://mdn.github.io/webaudio-examples/audio-analyser/viper.mp3",
    duration: 195,
    genre: "Space Ambient",
    trending: true,
    plays: 2301000,
    lyrics: [
      { time: 0, text: "[Brass Sensation Sweep]" }
    ]
  }
];
