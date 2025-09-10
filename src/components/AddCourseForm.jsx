import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddCourseForm = ({ onCourseAdded }) => {
  const [courseName, setCourseName] = useState("");
  const [durationValue, setDurationValue] = useState("");
  const [durationUnit, setDurationUnit] = useState("weeks");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!courseName.trim() || !durationValue.trim()) {
      setError("All fields are required.");
      return;
    }

    const duration = `${durationValue} ${durationUnit}`;

    try {
      const res = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseName, duration }),
      });

      if (!res.ok) throw new Error("Failed to add course");

      // Reset form fields
      setCourseName("");
      setDurationValue("");
      setDurationUnit("weeks");

      // Call parent callback
      if (onCourseAdded) onCourseAdded();

      // Navigate to enroll page
      navigate("/enroll");
    } catch (err) {
      setError("Error adding course.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Course</h2>
      <input
        type="text"
        placeholder="Course Name"
        value={courseName}
        onChange={(e) => setCourseName(e.target.value)}
      />

      <div style={{ display: "flex", gap: "8px" }}>
        <input
          type="number"
          min="1"
          placeholder="Duration"
          value={durationValue}
          onChange={(e) => setDurationValue(e.target.value)}
          style={{ flex: 2 }}
        />

        <select
          value={durationUnit}
          onChange={(e) => setDurationUnit(e.target.value)}
          style={{ flex: 1 }}
        >
          <option value="weeks">Weeks</option>
          <option value="months">Months</option>
        </select>
      </div>

      <button type="submit">Add Course</button>

      {error && <div style={{ color: "red" }}>{error}</div>}
    </form>
  );
};

export default AddCourseForm;
