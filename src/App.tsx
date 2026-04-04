import { useState, type FC } from 'react';
import { ChartPage } from './pages/chart-page';
import { albums as allAlbums } from './app/data';
import { AlbumsContext } from './features/albums';
import type { Album } from './entities/album';

const App: FC = () => {
  const [albums, setAlbums] = useState<Album[]>(allAlbums);

  return (
    <AlbumsContext.Provider value={{ albums, setAlbums, allAlbums }}>
      <div className="app">
        <ChartPage />
      </div>
    </AlbumsContext.Provider>
  );
};

export default App;
