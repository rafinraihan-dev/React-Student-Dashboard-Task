import PropTypes from 'prop-types';
import { useStudents } from '../context/StudentContext';

function SearchBar() {
  const { searchQuery, setSearchQuery } = useStudents();

  return (
    <div className="search-bar-wrapper">
      <span className="search-bar-icon" aria-hidden="true">🔍</span>
      <input
        type="text"
        className="search-bar-input"
        placeholder="Search by name or major…"
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
        aria-label="Search students"
      />
      {searchQuery && (
        <button
          className="search-clear-btn"
          onClick={() => setSearchQuery('')}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}

SearchBar.propTypes = {};

export default SearchBar;
