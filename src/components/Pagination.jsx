function Pagination({pagination, onChangePage}) {
  const handleClick = (e, page) => {
    e.preventDefault();
    onChangePage(page);
  }

  return(<>
    <nav aria-label="Page navigation example">
      {/* {JSON.stringify(pagination)} */}
      <ul className="pagination justify-content-center">
        <li className="page-item">
          <a className={`page-link ${pagination.has_pre ? "" : "disabled"}`} href="#" aria-label="Previous"
          onClick={(e) => handleClick(e, pagination.current_page-1)}
          >
            <span aria-hidden="true">&laquo;</span>
          </a>
        </li>
        {
          Array.from({ length: pagination.total_pages }, (_, index) => (
            <li className="page-item" key={`${index}_page`}>
              <a className={`page-link ${pagination.current_page === index + 1 ? "active" : ""}`} href="#" 
              onClick={(e) => handleClick(e, index + 1)}
              >
                {index + 1}
              </a>
            </li>
          ))
        }
        <li className="page-item">
          <a className={`page-link ${pagination.has_next ? "" : "disabled"}`} href="#" aria-label="Next"
          onClick={(e) => handleClick(e, pagination.current_page+1)}
          >
            <span aria-hidden="true">&raquo;</span>
          </a>
        </li>
      </ul>
    </nav>
  </>)
}

export default Pagination