import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { CourseProvider } from './context/CourseContext';
import Dashboard from './pages/Dashboard';
import CourseGenerator from './pages/CourseGenerator';
import MyCourses from './pages/MyCourses';
import CourseEditor from './pages/CourseEditor';
import Layout from './components/core/Layout';
import './App.css';

function App() {
  return (
    <CourseProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/generate-course" element={<CourseGenerator />} />
            <Route path="/my-courses" element={<MyCourses />} />
            <Route path="/course/:id" element={<CourseEditor />} />
          </Routes>
        </Layout>
      </Router>
    </CourseProvider>
  );
}

export default App;

