import ReactPaginateModule from 'react-paginate';
import css from './Pagination.module.css';

interface PaginationProps {
  totalPages: number;
  page: number;
  setPage: (page: number) => void;
}

// Workaround for ReactPaginate default export issue
const ReactPaginate =
  (ReactPaginateModule as typeof ReactPaginateModule & { default?: typeof ReactPaginateModule })
    .default ?? ReactPaginateModule;

function Pagination({ totalPages, page, setPage }: PaginationProps) {
  return (
    <ReactPaginate
      pageCount={totalPages}
      pageRangeDisplayed={5}
      marginPagesDisplayed={1}
      onPageChange={({ selected }) => setPage(selected + 1)}
      forcePage={page - 1}
      containerClassName={css.pagination}
      activeClassName={css.active}
      nextLabel="→"
      previousLabel="←"
    />
  );
}

export default Pagination;
