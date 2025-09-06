import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Starea inițială
const initialState = {
  courses: [],
  currentCourse: null,
  isGenerating: false,
  error: null,
  language: 'ro'
};

// Tipurile de acțiuni
const COURSE_ACTIONS = {
  SET_COURSES: 'SET_COURSES',
  ADD_COURSE: 'ADD_COURSE',
  UPDATE_COURSE: 'UPDATE_COURSE',
  DELETE_COURSE: 'DELETE_COURSE',
  SET_CURRENT_COURSE: 'SET_CURRENT_COURSE',
  SET_GENERATING: 'SET_GENERATING',
  SET_ERROR: 'SET_ERROR',
  SET_LANGUAGE: 'SET_LANGUAGE',
  CLEAR_ERROR: 'CLEAR_ERROR'
};

// Reducer pentru gestionarea stării
const courseReducer = (state, action) => {
  switch (action.type) {
    case COURSE_ACTIONS.SET_COURSES:
      return {
        ...state,
        courses: action.payload
      };
    
    case COURSE_ACTIONS.ADD_COURSE:
      const newCourses = [...state.courses, action.payload];
      localStorage.setItem('courses', JSON.stringify(newCourses));
      return {
        ...state,
        courses: newCourses
      };
    
    case COURSE_ACTIONS.UPDATE_COURSE:
      const updatedCourses = state.courses.map(course =>
        course.id === action.payload.id ? action.payload : course
      );
      localStorage.setItem('courses', JSON.stringify(updatedCourses));
      return {
        ...state,
        courses: updatedCourses,
        currentCourse: action.payload
      };
    
    case COURSE_ACTIONS.DELETE_COURSE:
      const filteredCourses = state.courses.filter(course => course.id !== action.payload);
      localStorage.setItem('courses', JSON.stringify(filteredCourses));
      return {
        ...state,
        courses: filteredCourses,
        currentCourse: state.currentCourse?.id === action.payload ? null : state.currentCourse
      };
    
    case COURSE_ACTIONS.SET_CURRENT_COURSE:
      return {
        ...state,
        currentCourse: action.payload
      };
    
    case COURSE_ACTIONS.SET_GENERATING:
      return {
        ...state,
        isGenerating: action.payload
      };
    
    case COURSE_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        isGenerating: false
      };
    
    case COURSE_ACTIONS.SET_LANGUAGE:
      localStorage.setItem('language', action.payload);
      return {
        ...state,
        language: action.payload
      };
    
    case COURSE_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null
      };
    
    default:
      return state;
  }
};

// Crearea contextului
const CourseContext = createContext();

// Hook pentru utilizarea contextului
export const useCourseContext = () => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourseContext must be used within a CourseProvider');
  }
  return context;
};

// Provider-ul contextului
export const CourseProvider = ({ children }) => {
  const [state, dispatch] = useReducer(courseReducer, initialState);

  // Încărcarea datelor din localStorage la inițializare
  useEffect(() => {
    const savedCourses = localStorage.getItem('courses');
    const savedLanguage = localStorage.getItem('language');
    
    if (savedCourses) {
      try {
        const courses = JSON.parse(savedCourses);
        dispatch({ type: COURSE_ACTIONS.SET_COURSES, payload: courses });
      } catch (error) {
        console.error('Error loading courses from localStorage:', error);
      }
    }
    
    if (savedLanguage) {
      dispatch({ type: COURSE_ACTIONS.SET_LANGUAGE, payload: savedLanguage });
    }
  }, []);

  // Funcții helper pentru acțiuni
  const addCourse = (course) => {
    const courseWithId = {
      ...course,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    dispatch({ type: COURSE_ACTIONS.ADD_COURSE, payload: courseWithId });
    return courseWithId;
  };

  const updateCourse = (courseId, updates) => {
    const course = state.courses.find(c => c.id === courseId);
    if (course) {
      const updatedCourse = {
        ...course,
        ...updates,
        updatedAt: new Date().toISOString()
      };
      dispatch({ type: COURSE_ACTIONS.UPDATE_COURSE, payload: updatedCourse });
      return updatedCourse;
    }
  };

  const deleteCourse = (courseId) => {
    dispatch({ type: COURSE_ACTIONS.DELETE_COURSE, payload: courseId });
  };

  const setCurrentCourse = (course) => {
    dispatch({ type: COURSE_ACTIONS.SET_CURRENT_COURSE, payload: course });
  };

  const setGenerating = (isGenerating) => {
    dispatch({ type: COURSE_ACTIONS.SET_GENERATING, payload: isGenerating });
  };

  const setError = (error) => {
    dispatch({ type: COURSE_ACTIONS.SET_ERROR, payload: error });
  };

  const clearError = () => {
    dispatch({ type: COURSE_ACTIONS.CLEAR_ERROR });
  };

  const setLanguage = (language) => {
    dispatch({ type: COURSE_ACTIONS.SET_LANGUAGE, payload: language });
  };

  // Funcții pentru statistici
  const getStatistics = () => {
    const courses = state.courses;
    const totalCourses = courses.length;
    const lowTicketCourses = courses.filter(c => c.type === 'low-ticket').length;
    const highTicketCourses = courses.filter(c => c.type === 'high-ticket').length;
    const ebooks = courses.filter(c => c.type === 'ebook').length;
    const leadMagnets = courses.filter(c => c.type === 'lead-magnet').length;
    
    return {
      totalCourses,
      lowTicketCourses,
      highTicketCourses,
      ebooks,
      leadMagnets
    };
  };

  const getCoursesByType = (type) => {
    return state.courses.filter(course => course.type === type);
  };

  const getCourseById = (id) => {
    return state.courses.find(course => course.id === id);
  };

  // Valoarea contextului
  const value = {
    // Starea
    courses: state.courses,
    currentCourse: state.currentCourse,
    isGenerating: state.isGenerating,
    error: state.error,
    language: state.language,
    
    // Acțiuni
    addCourse,
    updateCourse,
    deleteCourse,
    setCurrentCourse,
    setGenerating,
    setError,
    clearError,
    setLanguage,
    
    // Funcții helper
    getStatistics,
    getCoursesByType,
    getCourseById
  };

  return (
    <CourseContext.Provider value={value}>
      {children}
    </CourseContext.Provider>
  );
};

