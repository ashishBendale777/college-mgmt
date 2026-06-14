import pool from "../db.js";

export const getAllCourses = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT c.*, d.department_name
       FROM courses c
       JOIN departments d ON c.department_id = d.department_id
       ORDER BY c.course_id ASC`
    );

    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch courses", error: error.message });
  }
};

export const getCourseById = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      `SELECT c.*, d.department_name
       FROM courses c
       JOIN departments d ON c.department_id = d.department_id
       WHERE c.course_id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch course", error: error.message });
  }
};

export const createCourse = async (req, res) => {
  const {
    department_id,
    course_name,
    course_duration_years,
    total_seats,
    fees,
    course_type,
  } = req.body;

  if (!department_id || !course_name) {
    return res
      .status(400)
      .json({ message: "department_id and course_name are required" });
  }

  try {
    const result = await pool.query(
      `INSERT INTO courses
       (department_id, course_name, course_duration_years, total_seats, fees, course_type)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [department_id, course_name, course_duration_years, total_seats, fees, course_type]
    );

    res.status(201).json({
      message: "Course created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to create course", error: error.message });
  }
};

export const updateCourse = async (req, res) => {
  const { id } = req.params;
  const {
    department_id,
    course_name,
    course_duration_years,
    total_seats,
    fees,
    course_type,
  } = req.body;

  try {
    const result = await pool.query(
      `UPDATE courses
       SET department_id = $1,
           course_name = $2,
           course_duration_years = $3,
           total_seats = $4,
           fees = $5,
           course_type = $6
       WHERE course_id = $7
       RETURNING *`,
      [department_id, course_name, course_duration_years, total_seats, fees, course_type, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json({
      message: "Course updated successfully",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to update course", error: error.message });
  }
};

export const deleteCourse = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      "DELETE FROM courses WHERE course_id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json({ message: "Course deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete course", error: error.message });
  }
};
