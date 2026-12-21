import React from 'react';

type PaginationProps = {
  page: number;
  count: number;
  pageSize: number;
  onPage: (page: number) => void;
};

export const Pagination: React.FC<PaginationProps> = ({ page, count, pageSize, onPage }) => {
  const pages = Math.max(1, Math.ceil(count / pageSize));
  if (pages <= 1) {
    return null;
  }

  return (
    <div className="pagination">
      <button type="button" className="btn btn-secondary" disabled={page <= 1} onClick={() => onPage(page - 1)}>
        Previous
      </button>
      <p className="fine">
        Page {page} of {pages}
      </p>
      <button
        type="button"
        className="btn btn-secondary"
        disabled={page >= pages}
        onClick={() => onPage(page + 1)}
      >
        Next
      </button>
    </div>
  );
};
