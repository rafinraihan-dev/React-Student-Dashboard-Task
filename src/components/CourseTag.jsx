import PropTypes from 'prop-types';

const COLOR_MAP = {
  science: { bg: 'var(--tag-science-bg)', color: 'var(--tag-science)' },
  arts:    { bg: 'var(--tag-arts-bg)',    color: 'var(--tag-arts)'    },
  math:    { bg: 'var(--tag-math-bg)',    color: 'var(--tag-math)'    },
  tech:    { bg: 'var(--tag-tech-bg)',    color: 'var(--tag-tech)'    },
  history: { bg: 'var(--tag-history-bg)', color: 'var(--tag-history)' },
  default: { bg: 'var(--tag-default-bg)', color: 'var(--tag-default)' },
};

function CourseTag({ courseName, color = 'default' }) {
  const style = COLOR_MAP[color] || COLOR_MAP.default;

  return (
    <span
      className="course-tag"
      style={{ backgroundColor: style.bg, color: style.color }}
    >
      {courseName}
    </span>
  );
}

CourseTag.propTypes = {
  courseName: PropTypes.string.isRequired,
  color: PropTypes.oneOf(['science', 'arts', 'math', 'tech', 'history', 'default']),
};

export default CourseTag;
