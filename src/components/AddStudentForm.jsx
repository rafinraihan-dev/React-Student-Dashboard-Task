import { useState } from 'react';
import PropTypes from 'prop-types';
import { useStudents } from '../context/StudentContext';

const EMPTY_FORM = {
  name: '',
  id: '',
  major: '',
  gpa: '',
  courses: '',
};

const COURSE_COLORS = ['tech', 'science', 'math', 'arts', 'history', 'default'];

function AddStudentForm({ onClose, onSuccess }) {
  const { addStudent, students } = useStudents();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  function validate() {
    const errs = {};

    if (!form.name.trim()) {
      errs.name = 'Full name is required.';
    }

    if (!form.id.trim()) {
      errs.id = 'Student ID is required.';
    } else if (!/^\d+$/.test(form.id.trim())) {
      errs.id = 'Student ID must be numeric.';
    } else if (students.some(s => s.id === form.id.trim())) {
      errs.id = 'This Student ID already exists.';
    }

    if (!form.major.trim()) {
      errs.major = 'Major is required.';
    }

    const gpaNum = parseFloat(form.gpa);
    if (form.gpa === '') {
      errs.gpa = 'GPA is required.';
    } else if (isNaN(gpaNum) || gpaNum < 0 || gpaNum > 4.0) {
      errs.gpa = 'GPA must be a number between 0 and 4.0.';
    }

    return errs;
  }

  function handleChange(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit() {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    
    const parsedCourses = form.courses
      .split(',')
      .map(c => c.trim())
      .filter(Boolean)
      .map((name, i) => ({
        name,
        color: COURSE_COLORS[i % COURSE_COLORS.length],
      }));

    const newStudent = {
      id: form.id.trim(),
      name: form.name.trim(),
      avatar: null,
      gpa: parseFloat(form.gpa),
      major: form.major.trim(),
      credits: 0,
      courses: parsedCourses,
    };

    addStudent(newStudent);
    setForm(EMPTY_FORM);
    setErrors({});
    onSuccess();
    onClose();
  }

  return (
    <div className="form-overlay" role="dialog" aria-modal="true" aria-labelledby="form-title">
      <div className="form-panel">
        <div className="form-header">
          <h2 className="form-title" id="form-title">Add Student</h2>
          <button className="form-close-btn" onClick={onClose} aria-label="Close form">✕</button>
        </div>

        <div className="form-body">
          
          <div className="form-group">
            <label className="form-label" htmlFor="f-name">Full Name</label>
            <input
              id="f-name"
              className={`form-input${errors.name ? ' error' : ''}`}
              type="text"
              placeholder="e.g. Jane Smith"
              value={form.name}
              onChange={e => handleChange('name', e.target.value)}
            />
            {errors.name && <span className="form-error">⚠ {errors.name}</span>}
          </div>

          
          <div className="form-group">
            <label className="form-label" htmlFor="f-id">Student ID</label>
            <input
              id="f-id"
              className={`form-input${errors.id ? ' error' : ''}`}
              type="text"
              placeholder="e.g. 100007"
              value={form.id}
              onChange={e => handleChange('id', e.target.value)}
            />
            {errors.id && <span className="form-error">⚠ {errors.id}</span>}
            {!errors.id && <span className="form-hint">Must be unique and numeric.</span>}
          </div>

          
          <div className="form-group">
            <label className="form-label" htmlFor="f-major">Major</label>
            <input
              id="f-major"
              className={`form-input${errors.major ? ' error' : ''}`}
              type="text"
              placeholder="e.g. Computer Science"
              value={form.major}
              onChange={e => handleChange('major', e.target.value)}
            />
            {errors.major && <span className="form-error">⚠ {errors.major}</span>}
          </div>

          
          <div className="form-group">
            <label className="form-label" htmlFor="f-gpa">GPA</label>
            <input
              id="f-gpa"
              className={`form-input${errors.gpa ? ' error' : ''}`}
              type="number"
              step="0.1"
              min="0"
              max="4"
              placeholder="e.g. 3.7"
              value={form.gpa}
              onChange={e => handleChange('gpa', e.target.value)}
            />
            {errors.gpa && <span className="form-error">⚠ {errors.gpa}</span>}
            {!errors.gpa && <span className="form-hint">Between 0.0 and 4.0.</span>}
          </div>

          
          <div className="form-group">
            <label className="form-label" htmlFor="f-courses">Courses</label>
            <input
              id="f-courses"
              className="form-input"
              type="text"
              placeholder="e.g. Algorithms, Data Structures, OS"
              value={form.courses}
              onChange={e => handleChange('courses', e.target.value)}
            />
            <span className="form-hint">Comma-separated list of course names (optional).</span>
          </div>
        </div>

        <div className="form-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleSubmit}>Add Student</button>
        </div>
      </div>
    </div>
  );
}

AddStudentForm.propTypes = {
  onClose: PropTypes.func.isRequired,
  onSuccess: PropTypes.func.isRequired,
};

export default AddStudentForm;
