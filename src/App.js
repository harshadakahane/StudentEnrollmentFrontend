import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import AddStudentForm from "./components/AddStudentForm";
import AddCourseForm from "./components/AddCourseForm";
import EnrollstudentForm from "./components/EnrollStudentForm";
import EnrollmentsList from "./components/EnrollmentsList";

import { useState } from "react";

import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [step, setStep] = useState(1);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setStep(1);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setStep(1);
  };

  const handleStudentAdded = () => setStep(2);
  const handleCourseAdded = () => setStep(3);

  return (
    <Router>
      <div className="app-bg">
        <div className="app-container">
          <Routes>
            <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
            <Route path="/signup" element={<SignupPage />} />

            <Route
              path="/add-student"
              element={
                isLoggedIn ? (
                  <AddStudentForm onStudentAdded={handleStudentAdded} />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />

            <Route
              path="/add-course"
              element={
                isLoggedIn && step >= 2 ? (
                  <AddCourseForm onCourseAdded={handleCourseAdded} />
                ) : (
                  <Navigate to="/add-student" />
                )
              }
            />

            <Route
              path="/enroll"
              element={
                isLoggedIn && step >= 3 ? (
                  <EnrollstudentForm />
                ) : (
                  <Navigate to="/add-course" />
                )
              }
            />

            <Route
              path="/enrollments"
              element={
                isLoggedIn ? <EnrollmentsList /> : <Navigate to="/login" />
              }
            />

            <Route
              path="/"
              element={
                isLoggedIn ? <Navigate to="/add-student" /> : <Navigate to="/login" />
              }
            />
          </Routes>

          {isLoggedIn && (
            <div className="nav-footer">
              <button onClick={handleLogout}>Logout</button>
              <Link to="/add-student">Add Student</Link>
              <Link to="/add-course">Add Course</Link>
              <Link to="/enroll">Enroll</Link>
              <Link to="/enrollments">Enrollment List</Link>
            </div>
          )}
        </div>
      </div>
    </Router>
  );
}

export default App;
