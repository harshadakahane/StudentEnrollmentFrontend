import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const EnrollstudentForm = ({ onEnrollmentAdded }) => {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [studentId, setStudentId] = useState("");
  const [courseId, setCourseId] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/api/students")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch(() => setStudents([]));

    fetch("/api/courses")
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch(() => setCourses([]));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!studentId || !courseId) {
      setError("Please select both student and course.");
      return;
    }

    try {
      const res = await fetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId, courseId }),
      });

      if (res.status === 409) {
        setError("This student is already enrolled in the selected course.");
        return;
      }

      if (!res.ok) throw new Error("Failed to enroll student");

      setStudentId("");
      setCourseId("");
      setSuccess("Enrollment successful");
      onEnrollmentAdded && onEnrollmentAdded();

      setTimeout(() => navigate("/enrollments"), 1000);
    } catch (err) {
      setError("Error enrolling student.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Enroll Student in Course</h2>

      <select
        value={studentId}
        onChange={(e) => setStudentId(e.target.value)}
      >
        <option value="">Select Student</option>
        {students.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name} ({s.email})
          </option>
        ))}
      </select>

      <select
        value={courseId}
        onChange={(e) => setCourseId(e.target.value)}
      >
        <option value="">Select Course</option>
        {courses.map((c) => (
          <option key={c.id} value={c.id}>
            {c.courseName} ({c.duration})
          </option>
        ))}
      </select>

      <button type="submit">Enroll</button>

      {error && <div style={{ color: "red" }}>{error}</div>}
      {success && <div style={{ color: "green" }}>{success}</div>}
    </form>
  );
};

export default EnrollstudentForm;
