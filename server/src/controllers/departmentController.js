import pool from "../db.js";

export const createDepartment = async (req, res) => {
  const { department_name, hod_name, department_email } = req.body;

  if (!department_name) {
    return res.status(400).json({ message: "department_name is required" });
  }

  try {
    const result = await pool.query(
      `INSERT INTO department (department_name, hod_name, department_email)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [department_name, hod_name, department_email]
    );

    res.status(201).json({
      message: "Department created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create department",
      error: error.message,
    });
  }
};

export const getAllDepartments = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM department ORDER BY department_id ASC"
    );

    res.status(200).json({
      message: "All Deapartments",
      data: result.rows
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch departments",
      error: error.message,
    });
  }
};

export const getDepartmentById = async (req, res) => {
  const { id } = req.params;//1 2 3

  try {
    const result = await pool.query(
      "SELECT * FROM department WHERE department_id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Department not found" });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch department",
      error: error.message,
    });
  }
};

export const updateDepartment = async (req, res) => {
  const { id } = req.params;
  const { department_name, hod_name, department_email } = req.body;

  try {
    const result = await pool.query(
      `UPDATE departments
       SET department_name = $1, hod_name = $2, department_email = $3
       WHERE department_id = $4
       RETURNING *`,
      [department_name, hod_name, department_email, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Department not found" });
    }

    res.status(200).json({
      message: "Department updated successfully",
      data: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update department",
      error: error.message,
    });
  }
};

export const deleteDepartment = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      "DELETE FROM departments WHERE department_id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Department not found" });
    }

    res.status(200).json({ message: "Department deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete department",
      error: error.message,
    });
  }
};
