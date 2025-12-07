const pool = require('../config/db');

exports.calculateProjectRisk = async (req, res) => {
  try {
    const projects = await pool.query('SELECT * FROM projects WHERE status = \'Active\'');
    
    const risks = projects.rows.map(project => {
      let riskScore = 0;
      let riskFactors = [];

      // Budget overrun risk
      const budgetUsedPercent = (project.spent / project.budget) * 100;
      if (budgetUsedPercent > project.progress + 30) {
        riskScore += 40;
        riskFactors.push('Budget overrun');
      }

      // Schedule risk
      const today = new Date();
      const endDate = new Date(project.end_date);
      const daysRemaining = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));
      const progressRequired = (100 * (new Date() - new Date(project.start_date))) / 
                              (endDate - new Date(project.start_date));

      if (project.progress < progressRequired - 10) {
        riskScore += 30;
        riskFactors.push('Behind schedule');
      }

      // Determine risk level
      let riskLevel = 'Low';
      if (riskScore > 60) riskLevel = 'Critical';
      else if (riskScore > 40) riskLevel = 'High';
      else if (riskScore > 20) riskLevel = 'Medium';

      return {
        project_id: project.id,
        project_name: project.name,
        risk_score: Math.min(riskScore, 100),
        risk_level: riskLevel,
        risk_factors: riskFactors,
        budget_utilization: budgetUsedPercent.toFixed(2),
        progress: project.progress
      };
    });

    res.json(risks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getCashFlowForecast = async (req, res) => {
  try {
    const last6Months = await pool.query(`
      SELECT DATE_TRUNC('month', payment_date)::DATE as month, SUM(amount) as total
      FROM payments
      WHERE payment_date >= CURRENT_DATE - INTERVAL '6 months'
      GROUP BY DATE_TRUNC('month', payment_date)
      ORDER BY month DESC
      LIMIT 6
    `);

    const data = last6Months.rows;
    const averageMonthly = data.reduce((sum, row) => sum + parseFloat(row.total || 0), 0) / data.length;

    // Simple forecast for next month
    const forecast = {
      historical_data: data,
      avg_monthly_flow: averageMonthly.toFixed(2),
      next_month_forecast: (averageMonthly * 1.05).toFixed(2), // 5% growth
      confidence: 'Medium'
    };

    res.json(forecast);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getProjectHealth = async (req, res) => {
  try {
    const projects = await pool.query(`
      SELECT id, name, progress, budget, spent, status
      FROM projects
      ORDER BY id
    `);

    const health = projects.rows.map(project => ({
      id: project.id,
      name: project.name,
      overall_health: project.progress >= 40 ? 'Healthy' : 'At Risk',
      progress: project.progress,
      budget_utilization: ((project.spent / project.budget) * 100).toFixed(2),
      status: project.status
    }));

    res.json(health);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};