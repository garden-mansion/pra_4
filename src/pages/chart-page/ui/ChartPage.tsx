import { Pagination } from '@/widgets/pagination';
import { Table } from '@/widgets/table';
import { useState, type FC } from 'react';
import { useAlbumsSlice } from '../lib/useAlbumsSlice';
import { FiltersWrapper } from '@/widgets/filters-wrapper';
import { useAlbums } from '@/features/albums';
import { SortersWrapper } from '@/widgets/sorters-wrapper';

export const ChartPage: FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const elementsPerPage = 10;

  const resetCurrentPage = () => setCurrentPage(1);

  const { albums } = useAlbums();

  const currentAlbumsSlice = useAlbumsSlice({
    albums,
    currentPage,
    elementsPerPage,
  });

  return (
    <div>
      <h3>Чарт</h3>

      <FiltersWrapper resetCurrentPage={resetCurrentPage} />

      <SortersWrapper />

      <Pagination
        totalElements={albums.length}
        elementsPerPage={elementsPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      <Table albums={currentAlbumsSlice} />
    </div>
  );
};
