import { useStudents } from '../context/StudentContext';

const SORT_OPTIONS = [
  { key: 'default', label: 'Default' },
  { key: 'name',    label: 'Name A–Z' },
  { key: 'gpa',     label: 'GPA ↓' },
];

function SortControls() {
  const { sortPreference, setSortPreference } = useStudents();

  return (
    <div className="sort-controls" role="group" aria-label="Sort students">
      <span className="sort-label">Sort</span>
      {SORT_OPTIONS.map(opt => (
        <button
          key={opt.key}
          className={`sort-btn${sortPreference === opt.key ? ' active' : ''}`}
          onClick={() => setSortPreference(opt.key)}
          aria-pressed={sortPreference === opt.key}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export default SortControls;
