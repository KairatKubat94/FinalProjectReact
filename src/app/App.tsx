import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { StudentList } from './components/StudentList';
import { StudentDetail } from './components/StudentDetail';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/students/:id" element={<StudentDetail />} />
      </Routes>
    </Router>
  );
}
