const pool = require('../config/db');

exports.getProjects = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM projects ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createProject = async (req, res) => {
  try {
    const { name, description, budget, project_manager_id, start_date, end_date } = req.body;
    const result = await pool.query(
      'INSERT INTO projects (name, description, budget, project_manager_id, start_date, end_date) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [name, description, budget, project_manager_id, start_date, end_date]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateProjectProgress = async (req, res) => {
  try {
    const { id } = req.params;
    const { progress, spent } = req.body;
    const result = await pool.query(
      'UPDATE projects SET progress = $1, spent = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $3 RETURNING *',
      [progress, spent, id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};