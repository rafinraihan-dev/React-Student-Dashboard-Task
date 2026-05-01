import PropTypes from 'prop-types';

function StatBadge({ label, value, highlight }) {
  const gpaClass =
    label === 'GPA'
      ? parseFloat(value) >= 3.6
        ? 'gpa-high'
        : parseFloat(value) >= 3.0
        ? 'gpa-mid'
        : 'gpa-low'
      : '';

  return (
    <div className="stat-badge">
      <span className="stat-badge-label">{label}</span>
      <span className={`stat-badge-value ${gpaClass} ${highlight ? 'gpa-high' : ''}`}>
        {value}
      </span>
    </div>
  );
}

StatBadge.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  highlight: PropTypes.bool,
};

export default StatBadge;
