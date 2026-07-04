import React from 'react';
import { useMusicStore } from '../store/useMusicStore';
import { mockSongs, mockArtists, mockAlbums } from '../data/mockMusic';
import { SongCard } from '../components/SongCard';
import { Search as SearchIcon, Disc, User, Music } from 'lucide-react';

export const Search: React.FC = () => {
  const { searchQuery } = useMusicStore();

  const query = searchQuery.toLowerCase().trim();

  // Filter songs by title, artist, album, or lyrics content
  const filteredSongs = mockSongs.filter((song) => {
    return (
      song.title.toLowerCase().includes(query) ||
      song.artist.toLowerCase().includes(query) ||
      song.album.toLowerCase().includes(query) ||
      song.lyrics.some((line) => line.text.toLowerCase().includes(query))
    );
  });

  // Filter artists
  const filteredArtists = mockArtists.filter((artist) => 
    artist.name.toLowerCase().includes(query) ||
    artist.genres.some((g) => g.toLowerCase().includes(query))
  );

  // Filter albums
  const filteredAlbums = mockAlbums.filter((album) =>
    album.title.toLowerCase().includes(query) ||
    album.artistName.toLowerCase().includes(query)
  );

  const hasResults = filteredSongs.length > 0 || filteredArtists.length > 0 || filteredAlbums.length > 0;

  return (
    <div className="space-y-8 pb-12 overflow-y-auto max-h-[calc(100vh-10rem)] pr-2 custom-scrollbar">
      {/* Search status summary */}
      {query ? (
        <div>
          <h2 className="text-xl font-outfit font-semibold text-white/90">
            Search Results for <span className="text-brand-neonPurple">"{searchQuery}"</span>
          </h2>
          <p className="text-xs text-white/40 mt-1">
            Found {filteredSongs.length} songs, {filteredArtists.length} artists, and {filteredAlbums.length} albums.
          </p>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/20 animate-pulse">
            <SearchIcon className="w-8 h-8" />
          </div>
          <div className="max-w-sm">
            <h3 className="font-outfit font-bold text-lg text-white">Search PulseWave X</h3>
            <p className="text-sm text-white/40 mt-1.5">
              Type in the header search box to discover tracks, artists, albums, or lyrics.
            </p>
          </div>
        </div>
      )}

      {query && hasResults && (
        <>
          {/* Songs Section */}
          {filteredSongs.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-white/90">
                <Music className="w-4 h-4 text-brand-purple" />
                <h3 className="text-lg font-outfit font-bold">Matching Tracks</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredSongs.map((song) => (
                  <SongCard key={song.id} song={song} queueContext={filteredSongs} />
                ))}
              </div>
            </section>
          )}

          {/* Artists Section */}
          {filteredArtists.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-white/90">
                <User className="w-4 h-4 text-brand-blue" />
                <h3 className="text-lg font-outfit font-bold">Artists</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {filteredArtists.map((artist) => (
                  <div
                    key={artist.id}
                    onClick={() => useMusicStore.getState().setActiveArtistId(artist.name)}
                    className="glass-panel-interactive p-4 rounded-2xl flex flex-col items-center text-center cursor-pointer"
                  >
                    <div className="w-24 h-24 rounded-full overflow-hidden shadow-lg border border-white/10 mb-3">
                      <img src={artist.avatarUrl} alt={artist.name} className="w-full h-full object-cover" />
                    </div>
                    <h4 className="font-outfit font-bold text-sm text-white hover:text-brand-neonBlue transition">{artist.name}</h4>
                    <span className="text-[10px] text-white/40 block mt-1">{artist.genres[0]}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Albums Section */}
          {filteredAlbums.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-white/90">
                <Disc className="w-4 h-4 text-pink-500" />
                <h3 className="text-lg font-outfit font-bold">Albums</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredAlbums.map((album) => (
                  <div
                    key={album.id}
                    onClick={() => useMusicStore.getState().setActiveAlbumId(album.id)}
                    className="glass-panel-interactive p-4 rounded-2xl flex flex-col gap-3 cursor-pointer"
                  >
                    <div className="aspect-square w-full rounded-xl overflow-hidden shadow-md">
                      <img src={album.coverUrl} alt={album.title} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-outfit font-bold text-sm text-white truncate hover:text-brand-neonPurple transition">
                        {album.title}
                      </h4>
                      <p className="text-xs text-white/50 truncate mt-0.5">{album.artistName}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {query && !hasResults && (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/20">
            <SearchIcon className="w-8 h-8" />
          </div>
          <div className="max-w-sm">
            <h3 className="font-outfit font-bold text-lg text-white">No Results Found</h3>
            <p className="text-sm text-white/40 mt-1.5">
              We couldn't find matches for "{searchQuery}". Check the spelling or search for alternative keywords.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
export default Search;
