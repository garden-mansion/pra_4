interface GetPagesNumbersParams {
  totalElements: number;
  elementsPerPage: number;
}

export const getPagesNumbers = ({
  totalElements,
  elementsPerPage,
}: GetPagesNumbersParams) =>
  Array.from(
    { length: Math.ceil(totalElements / elementsPerPage) },
    (_, index) => index + 1,
  );
