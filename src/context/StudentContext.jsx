import { createContext, useContext, useState, useEffect } from 'react';

const INITIAL_STUDENTS = [
  {
    id: '22-49667-3',
    name: 'Rafin Raihan',
    avatar: null,
    gpa: 3.1,
    major: 'Software Engineering',
    credits: 96,
    courses: [
      { name: 'Algorithms', color: 'tech' },
      { name: 'Next js', color: 'science' },
      { name: 'MongoDB', color: 'math' },
    ],
  },
  {
    id: '23-66574-3',
    name: 'Mohammad Bayezid',
    avatar: null,
    gpa: 3.4,
    major: 'Data Science',
    credits: 78,
    courses: [
      { name: 'Statistics', color: 'math' },
      { name: 'Python', color: 'tech' },
      { name: 'Data Viz', color: 'arts' },
    ],
  },
  {
    id: '22-49657-1',
    name: 'Mahir Ayon',
    avatar: null,
    gpa: 3.7,
    major: 'Biomedical Engineering',
    credits: 102,
    courses: [
      { name: 'Cell Biology', color: 'science' },
      { name: 'Thermodynamics', color: 'science' },
      { name: 'Med Ethics', color: 'history' },
    ],
  },
  {
    id: '22-87654-2',
    name: 'Srabon Shafin',
    avatar: null,
    gpa: 2.8,
    major: 'Economics',
    credits: 60,
    courses: [
      { name: 'Microeconomics', color: 'history' },
      { name: 'Game Theory', color: 'math' },
    ],
  },
  {
    id: '22-34567-2',
    name: 'Mahidul Islam',
    avatar: null,
    gpa: 4.0,
    major: 'Software Engineering',
    credits: 114,
    courses: [
      { name: '.NET', color: 'science' },
      { name: 'Spring Boot', color: 'science' },
      { name: 'SQT', color: 'tech' },
    ],
  },
  {
    id: '22-34567-3',
    name: 'Nadim Hossain Tonmoy',
    avatar: null,
    gpa: 3.1,
    major: 'Motion Graphics',
    credits: 72,
    courses: [
      { name: 'Typography', color: 'arts' },
      { name: 'UX Design', color: 'arts' },
      { name: 'Rotoscope', color: 'history' },
    ],
  },
];

export const StudentContext = createContext(null);

export function StudentProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortPreference, setSortPreference] = useState('default');
  const [favorites, setFavorites] = useState({});

  
  useEffect(() => {
  const timer = setTimeout(() => {
    setStudents(INITIAL_STUDENTS);
    setLoading(false);
  }, 1500);
  return () => clearTimeout(timer);
}, []);

  
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('sd-students', JSON.stringify(students));
    }
  }, [students, loading]);

  
  useEffect(() => {
    const filtered = getFilteredStudents();
    document.title = `Dashboard — ${filtered.length} Student${filtered.length !== 1 ? 's' : ''}`;
  });

  function getFilteredStudents() {
    let list = [...students];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        s =>
          s.name.toLowerCase().includes(q) ||
          s.major.toLowerCase().includes(q)
      );
    }
    if (sortPreference === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortPreference === 'gpa') {
      list.sort((a, b) => b.gpa - a.gpa);
    }
    return list;
  }

  function addStudent(studentData) {
    setStudents(prev => [studentData, ...prev]);
  }

  function removeStudent(id) {
    setStudents(prev => prev.filter(s => s.id !== id));
    setFavorites(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  function toggleFavorite(id) {
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  }

  const favoritesCount = Object.values(favorites).filter(Boolean).length;

  return (
    <StudentContext.Provider
      value={{
        students,
        loading,
        searchQuery,
        setSearchQuery,
        sortPreference,
        setSortPreference,
        favorites,
        toggleFavorite,
        favoritesCount,
        addStudent,
        removeStudent,
        getFilteredStudents,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  return useContext(StudentContext);
}
