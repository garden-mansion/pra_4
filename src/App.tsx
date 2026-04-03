import type { FC } from 'react';
import { ChartPage } from './pages/chart-page';
import { albums } from './app/data';

const App: FC = () => {
  return (
    <div className="app">
      <ChartPage albums={albums} />
    </div>
  );
};

export default App;
