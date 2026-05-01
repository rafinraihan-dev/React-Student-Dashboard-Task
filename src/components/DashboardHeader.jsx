import PropTypes from 'prop-types';
import StatBadge from './StatBadge';
import { useTheme } from '../context/ThemeContext';
import { useStudents } from '../context/StudentContext';

function DashboardHeader({ totalStudents, onAddStudent }) {
  const { theme, toggleTheme } = useTheme();
  const { favoritesCount } = useStudents();

  return (
    <header className="dashboard-header">
      <div className="header-top">
        <div className="header-brand">
          <h1 className="header-title">
            Student<span>Dashboard</span>
          </h1>
          <p className="header-tagline">Academic Performance Dashboard</p>
        </div>

        <div className="header-actions">
          
          {favoritesCount > 0 && (
            <div className="favorites-badge">
              ❤️ {favoritesCount} Favorite{favoritesCount !== 1 ? 's' : ''}
            </div>
          )}

          
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>

          
          <button className="add-student-btn" onClick={onAddStudent}>
            + Add Student
          </button>
        </div>
      </div>

      
      <nav className="header-nav" aria-label="Dashboard stats">
        <div className="nav-stat">
          <strong>{totalStudents}</strong>
          <span>Total Students</span>
        </div>
        <StatBadge label="Avg GPA" value="3.5" />
        <StatBadge label="Departments" value="6" />
        <StatBadge label="Term" value="Fall 2025" />
      </nav>
    </header>
  );
}

DashboardHeader.propTypes = {
  totalStudents: PropTypes.number.isRequired,
  onAddStudent: PropTypes.func.isRequired,
};

export default DashboardHeader;
