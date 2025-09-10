import { useState, useEffect } from "react";

const EnrollmentsList = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [filterCourseId, setFilterCourseId] = useState("");
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("/api/enrollments")
      .then((res) => res.json())
      .then((data) => setEnrollments(data))
      .catch(() => setEnrollments([]));

    fetch("/api/courses")
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch(() => setCourses([]));
  }, []);

  const filteredEnrollments = filterCourseId
    ? enrollments.filter((e) => e.courseId === parseInt(filterCourseId))
    : enrollments;

  return (
    <div>
      <h2>Enrolled Students</h2>

      <div>
        <label>Filter by Course: </label>
        <select
          value={filterCourseId}
          onChange={(e) => setFilterCourseId(e.target.value)}
        >
          <option value="">All Courses</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.courseName}
            </option>
          ))}
        </select>
      </div>

      <table
        border="1"
        cellPadding="6"
        style={{ marginTop: "1em", width: "100%" }}
      >
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Email</th>
            <th>Course Name</th>
            <th>Duration</th>
          </tr>
        </thead>
        <tbody>
          {filteredEnrollments.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No enrollments found.
              </td>
            </tr>
          ) : (
            filteredEnrollments.map((e) => (
              <tr key={e.id}>
                <td>{e.studentName}</td>
                <td>{e.studentEmail}</td>
                <td>{e.courseName}</td>
                <td>{e.courseDuration}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EnrollmentsList;
