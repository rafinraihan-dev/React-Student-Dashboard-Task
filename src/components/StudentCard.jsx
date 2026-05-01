import PropTypes from 'prop-types';
import StatBadge from './StatBadge';
import CourseTag from './CourseTag';
import { useStudents } from '../context/StudentContext';

function getInitials(name) {
  return name
    .split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function StudentCard({ student }) {
  const { favorites, toggleFavorite, removeStudent } = useStudents();
  const isFavorited = !!favorites[student.id];

  return (
    <article className={`student-card${isFavorited ? ' favorited' : ''}`}>
      <div className="card-header">
        <div className="avatar-wrapper">
          {student.avatar ? (
            <img
              className="avatar"
              src={student.avatar}
              alt={`${student.name} avatar`}
            />
          ) : (
            <div className="avatar-initials">{getInitials(student.name)}</div>
          )}
        </div>

        <div className="student-info">
          <h3 className="student-name">{student.name}</h3>
          <p className="student-id">ID: {student.id}</p>
          <p className="student-major">{student.major}</p>
        </div>

        
        <button
          className="fav-btn"
          onClick={() => toggleFavorite(student.id)}
          title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
          aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorited ? '❤️' : '🤍'}
        </button>
      </div>

      
      <div className="card-stats">
        <StatBadge label="GPA" value={student.gpa.toFixed(1)} />
        <StatBadge label="Credits" value={student.credits} />
      </div>

      
      <div className="card-courses">
        {student.courses.map(course => (
          <CourseTag
            key={course.name}
            courseName={course.name}
            color={course.color}
          />
        ))}
      </div>

      
      <div className="card-footer">
        <button
          className="remove-btn"
          onClick={() => removeStudent(student.id)}
          aria-label={`Remove ${student.name}`}
        >
          Remove Student
        </button>
      </div>
    </article>
  );
}

StudentCard.propTypes = {
  student: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    avatar: PropTypes.string,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,
    credits: PropTypes.number.isRequired,
    courses: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string.isRequired,
        color: PropTypes.string,
      })
    ).isRequired,
  }).isRequired,
};

export default StudentCard;
