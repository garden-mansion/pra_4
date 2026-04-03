import type { Album } from '@/entities/album';
import { Pagination } from '@/widgets/pagination';
import { Table } from '@/widgets/table';
import { useState, type FC } from 'react';
import { useAlbumsSlice } from '../lib/useAlbumsSlice';

interface ChartPageProps {
  albums: Album[];
}

export const ChartPage: FC<ChartPageProps> = ({ albums }) => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const elementsPerPage = 10;

  const currentAlbumsSlice = useAlbumsSlice({
    albums,
    currentPage,
    elementsPerPage,
  });

  return (
    <div>
      <h3>Чарт</h3>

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
