import { useState, useEffect } from 'react';
import DashboardHeader from './components/DashboardHeader';
import StudentCard from './components/StudentCard';
import SearchBar from './components/SearchBar';
import SortControls from './components/SortControls';
import AddStudentForm from './components/AddStudentForm';
import { useStudents } from './context/StudentContext';


function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="spinner" aria-hidden="true" />
      <p className="loading-text">Loading students…</p>
    </div>
  );
}


function SuccessNotification({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="notification" role="status">
      ✅ {message}
    </div>
  );
}

function App() {
  const { loading, students, getFilteredStudents } = useStudents();
  const [showForm, setShowForm] = useState(false);
  const [notification, setNotification] = useState(null);

  const filteredStudents = getFilteredStudents();

  function handleSuccess() {
    setNotification('Student added successfully!');
  }

  return (
    <div className="app-wrapper">
      <DashboardHeader
        totalStudents={students.length}
        onAddStudent={() => setShowForm(true)}
      />

      <main className="main-content">
        {loading ? (
          <LoadingScreen />
        ) : (
          <>
            
            <div className="controls-bar">
              <SearchBar />
              <SortControls />
            </div>

            
            <p className="students-section-title">
              {filteredStudents.length} Student{filteredStudents.length !== 1 ? 's' : ''} Found
            </p>

            <div className="students-grid">
              {filteredStudents.length > 0 ? (
                filteredStudents.map(student => (
                  <StudentCard key={student.id} student={student} />
                ))
              ) : (
                <div className="no-results">
                  <div className="no-results-icon">🔍</div>
                  <h3>No students found</h3>
                  <p>Try a different name or major.</p>
                </div>
              )}
            </div>
          </>
        )}
      </main>

      
      {showForm && (
        <AddStudentForm
          onClose={() => setShowForm(false)}
          onSuccess={handleSuccess}
        />
      )}

      
      {notification && (
        <SuccessNotification
          message={notification}
          onDone={() => setNotification(null)}
        />
      )}
    </div>
  );
}

export default App;
