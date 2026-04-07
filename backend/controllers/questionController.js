const pool = require('../config/database');

class QuestionController {
  static async createQuestion(req, res) {
    try {
      const { category_id, type_id, question_text, options, correct_answer, explanation, difficulty } = req.body;
      const created_by = req.user.id;

      // Validate category and type exist
      const [categories] = await pool.execute('SELECT id FROM question_categories WHERE id = ?', [category_id]);
      if (categories.length === 0) {
        return res.status(400).json({ message: 'Invalid category' });
      }

      const [types] = await pool.execute('SELECT id FROM question_types WHERE id = ?', [type_id]);
      if (types.length === 0) {
        return res.status(400).json({ message: 'Invalid question type' });
      }

      // Insert question
      const [result] = await pool.execute(
        'INSERT INTO questions (category_id, type_id, question_text, options, correct_answer, explanation, difficulty, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [category_id, type_id, question_text, JSON.stringify(options), correct_answer, explanation, difficulty, created_by]
      );

      res.status(201).json({
        message: 'Question created successfully',
        question: {
          id: result.insertId,
          category_id,
          type_id,
          question_text,
          options,
          correct_answer,
          explanation,
          difficulty,
          created_by
        }
      });
    } catch (error) {
      console.error('Create question error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async getQuestions(req, res) {
    try {
      const { category_id, type_id, difficulty, page = 1, limit = 10 } = req.query;
      let query = `
        SELECT q.*, qc.name as category_name, qt.name as type_name, a.full_name as created_by_name
        FROM questions q
        LEFT JOIN question_categories qc ON q.category_id = qc.id
        LEFT JOIN question_types qt ON q.type_id = qt.id
        LEFT JOIN admins a ON q.created_by = a.id
        WHERE 1=1
      `;
      const params = [];

      if (category_id) {
        query += ' AND q.category_id = ?';
        params.push(category_id);
      }

      if (type_id) {
        query += ' AND q.type_id = ?';
        params.push(type_id);
      }

      if (difficulty) {
        query += ' AND q.difficulty = ?';
        params.push(difficulty);
      }

      query += ' ORDER BY q.created_at DESC LIMIT ? OFFSET ?';
      params.push(parseInt(limit), (parseInt(page) - 1) * parseInt(limit));

      const [questions] = await pool.execute(query, params);

      // Parse JSON options
      const formattedQuestions = questions.map(q => ({
        ...q,
        options: JSON.parse(q.options)
      }));

      res.json({
        message: 'Questions retrieved successfully',
        questions: formattedQuestions
      });
    } catch (error) {
      console.error('Get questions error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async getQuestionById(req, res) {
    try {
      const { id } = req.params;

      const [questions] = await pool.execute(`
        SELECT q.*, qc.name as category_name, qt.name as type_name, a.full_name as created_by_name
        FROM questions q
        LEFT JOIN question_categories qc ON q.category_id = qc.id
        LEFT JOIN question_types qt ON q.type_id = qt.id
        LEFT JOIN admins a ON q.created_by = a.id
        WHERE q.id = ?
      `, [id]);

      if (questions.length === 0) {
        return res.status(404).json({ message: 'Question not found' });
      }

      const question = {
        ...questions[0],
        options: JSON.parse(questions[0].options)
      };

      res.json({
        message: 'Question retrieved successfully',
        question
      });
    } catch (error) {
      console.error('Get question error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async updateQuestion(req, res) {
    try {
      const { id } = req.params;
      const { category_id, type_id, question_text, options, correct_answer, explanation, difficulty } = req.body;

      // Check if question exists
      const [existingQuestions] = await pool.execute('SELECT id FROM questions WHERE id = ?', [id]);
      if (existingQuestions.length === 0) {
        return res.status(404).json({ message: 'Question not found' });
      }

      // Update question
      await pool.execute(
        'UPDATE questions SET category_id = ?, type_id = ?, question_text = ?, options = ?, correct_answer = ?, explanation = ?, difficulty = ? WHERE id = ?',
        [category_id, type_id, question_text, JSON.stringify(options), correct_answer, explanation, difficulty, id]
      );

      res.json({
        message: 'Question updated successfully'
      });
    } catch (error) {
      console.error('Update question error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async deleteQuestion(req, res) {
    try {
      const { id } = req.params;

      // Check if question exists
      const [existingQuestions] = await pool.execute('SELECT id FROM questions WHERE id = ?', [id]);
      if (existingQuestions.length === 0) {
        return res.status(404).json({ message: 'Question not found' });
      }

      // Delete question
      await pool.execute('DELETE FROM questions WHERE id = ?', [id]);

      res.json({
        message: 'Question deleted successfully'
      });
    } catch (error) {
      console.error('Delete question error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async getCategories(req, res) {
    try {
      const [categories] = await pool.execute('SELECT * FROM question_categories ORDER BY name');

      res.json({
        message: 'Categories retrieved successfully',
        categories
      });
    } catch (error) {
      console.error('Get categories error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async getTypes(req, res) {
    try {
      const [types] = await pool.execute('SELECT * FROM question_types ORDER BY name');

      res.json({
        message: 'Question types retrieved successfully',
        types
      });
    } catch (error) {
      console.error('Get types error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async getRandomQuestions(req, res) {
    try {
      const { category_id, type_id, difficulty, count = 10 } = req.query;
      let query = `
        SELECT q.*, qc.name as category_name, qt.name as type_name
        FROM questions q
        LEFT JOIN question_categories qc ON q.category_id = qc.id
        LEFT JOIN question_types qt ON q.type_id = qt.id
        WHERE 1=1
      `;
      const params = [];

      if (category_id) {
        query += ' AND q.category_id = ?';
        params.push(category_id);
      }

      if (type_id) {
        query += ' AND q.type_id = ?';
        params.push(type_id);
      }

      if (difficulty) {
        query += ' AND q.difficulty = ?';
        params.push(difficulty);
      }

      query += ' ORDER BY RAND() LIMIT ?';
      params.push(parseInt(count));

      const [questions] = await pool.execute(query, params);

      // Parse JSON options and remove correct_answer for user view
      const formattedQuestions = questions.map(q => ({
        ...q,
        options: JSON.parse(q.options),
        correct_answer: undefined
      }));

      res.json({
        message: 'Random questions retrieved successfully',
        questions: formattedQuestions
      });
    } catch (error) {
      console.error('Get random questions error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

module.exports = QuestionController;
