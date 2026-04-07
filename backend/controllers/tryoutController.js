const pool = require('../config/database');

class TryoutController {
  static async createSession(req, res) {
    try {
      const { title, description, duration_minutes, total_questions, price = 0 } = req.body;
      const created_by = req.user.id;

      const [result] = await pool.execute(
        'INSERT INTO tryout_sessions (title, description, duration_minutes, total_questions, price, created_by) VALUES (?, ?, ?, ?, ?, ?)',
        [title, description, duration_minutes, total_questions, price, created_by]
      );

      res.status(201).json({
        message: 'Tryout session created successfully',
        session: {
          id: result.insertId,
          title,
          description,
          duration_minutes,
          total_questions,
          price,
          created_by
        }
      });
    } catch (error) {
      console.error('Create session error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async getSessions(req, res) {
    try {
      const { page = 1, limit = 10, is_active } = req.query;
      let query = `
        SELECT ts.*, a.full_name as created_by_name
        FROM tryout_sessions ts
        LEFT JOIN admins a ON ts.created_by = a.id
        WHERE 1=1
      `;
      const params = [];

      if (is_active !== undefined) {
        query += ' AND ts.is_active = ?';
        params.push(is_active === 'true');
      }

      query += ' ORDER BY ts.created_at DESC LIMIT ? OFFSET ?';
      params.push(parseInt(limit), (parseInt(page) - 1) * parseInt(limit));

      const [sessions] = await pool.execute(query, params);

      res.json({
        message: 'Sessions retrieved successfully',
        sessions
      });
    } catch (error) {
      console.error('Get sessions error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async getSessionById(req, res) {
    try {
      const { id } = req.params;

      const [sessions] = await pool.execute(`
        SELECT ts.*, a.full_name as created_by_name
        FROM tryout_sessions ts
        LEFT JOIN admins a ON ts.created_by = a.id
        WHERE ts.id = ?
      `, [id]);

      if (sessions.length === 0) {
        return res.status(404).json({ message: 'Session not found' });
      }

      res.json({
        message: 'Session retrieved successfully',
        session: sessions[0]
      });
    } catch (error) {
      console.error('Get session error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async addQuestionsToSession(req, res) {
    try {
      const { id } = req.params;
      const { question_ids } = req.body;

      // Check if session exists
      const [sessions] = await pool.execute('SELECT id, total_questions FROM tryout_sessions WHERE id = ?', [id]);
      if (sessions.length === 0) {
        return res.status(404).json({ message: 'Session not found' });
      }

      // Validate question count
      if (question_ids.length !== sessions[0].total_questions) {
        return res.status(400).json({ message: `Expected ${sessions[0].total_questions} questions, got ${question_ids.length}` });
      }

      // Clear existing questions for this session
      await pool.execute('DELETE FROM tryout_session_questions WHERE session_id = ?', [id]);

      // Add questions to session
      for (let i = 0; i < question_ids.length; i++) {
        await pool.execute(
          'INSERT INTO tryout_session_questions (session_id, question_id, question_order) VALUES (?, ?, ?)',
          [id, question_ids[i], i + 1]
        );
      }

      res.json({
        message: 'Questions added to session successfully'
      });
    } catch (error) {
      console.error('Add questions to session error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async getSessionQuestions(req, res) {
    try {
      const { id } = req.params;
      const { for_user = false } = req.query;

      let query = `
        SELECT tsq.question_order, q.*, qc.name as category_name, qt.name as type_name
        FROM tryout_session_questions tsq
        LEFT JOIN questions q ON tsq.question_id = q.id
        LEFT JOIN question_categories qc ON q.category_id = qc.id
        LEFT JOIN question_types qt ON q.type_id = qt.id
        WHERE tsq.session_id = ?
        ORDER BY tsq.question_order
      `;

      const [questions] = await pool.execute(query, [id]);

      // Format questions
      const formattedQuestions = questions.map(q => {
        const formatted = {
          ...q,
          options: JSON.parse(q.options)
        };

        // Remove correct_answer if this is for user view
        if (for_user === 'true') {
          delete formatted.correct_answer;
        }

        return formatted;
      });

      res.json({
        message: 'Session questions retrieved successfully',
        questions: formattedQuestions
      });
    } catch (error) {
      console.error('Get session questions error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async startAttempt(req, res) {
    try {
      const { session_id } = req.body;
      const user_id = req.user.id;

      // Check if session exists and is active
      const [sessions] = await pool.execute(
        'SELECT id, title, duration_minutes, total_questions, price FROM tryout_sessions WHERE id = ? AND is_active = true',
        [session_id]
      );

      if (sessions.length === 0) {
        return res.status(404).json({ message: 'Session not found or inactive' });
      }

      const session = sessions[0];

      // Check if user has already paid (if price > 0)
      if (session.price > 0) {
        const [payments] = await pool.execute(
          'SELECT id FROM payments WHERE user_id = ? AND session_id = ? AND payment_status = "completed"',
          [user_id, session_id]
        );

        if (payments.length === 0) {
          return res.status(403).json({ message: 'Payment required to access this session' });
        }
      }

      // Check if user has an ongoing attempt
      const [existingAttempts] = await pool.execute(
        'SELECT id FROM user_attempts WHERE user_id = ? AND session_id = ? AND status = "in_progress"',
        [user_id, session_id]
      );

      if (existingAttempts.length > 0) {
        return res.status(400).json({ message: 'You already have an ongoing attempt for this session' });
      }

      // Create new attempt
      const [result] = await pool.execute(
        'INSERT INTO user_attempts (user_id, session_id, total_questions) VALUES (?, ?, ?)',
        [user_id, session_id, session.total_questions]
      );

      res.status(201).json({
        message: 'Attempt started successfully',
        attempt: {
          id: result.insertId,
          user_id,
          session_id,
          total_questions: session.total_questions,
          duration_minutes: session.duration_minutes,
          started_at: new Date()
        }
      });
    } catch (error) {
      console.error('Start attempt error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async submitAnswer(req, res) {
    try {
      const { attempt_id, question_id, user_answer } = req.body;

      // Check if attempt exists and is in progress
      const [attempts] = await pool.execute(
        'SELECT id, user_id, session_id FROM user_attempts WHERE id = ? AND status = "in_progress"',
        [attempt_id]
      );

      if (attempts.length === 0) {
        return res.status(404).json({ message: 'Attempt not found or not in progress' });
      }

      const attempt = attempts[0];

      // Check if attempt belongs to user
      if (attempt.user_id !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
      }

      // Get correct answer
      const [questions] = await pool.execute(
        'SELECT correct_answer FROM questions WHERE id = ?',
        [question_id]
      );

      if (questions.length === 0) {
        return res.status(404).json({ message: 'Question not found' });
      }

      const is_correct = questions[0].correct_answer === user_answer;

      // Check if answer already exists
      const [existingAnswers] = await pool.execute(
        'SELECT id FROM user_answers WHERE attempt_id = ? AND question_id = ?',
        [attempt_id, question_id]
      );

      if (existingAnswers.length > 0) {
        // Update existing answer
        await pool.execute(
          'UPDATE user_answers SET user_answer = ?, is_correct = ? WHERE attempt_id = ? AND question_id = ?',
          [user_answer, is_correct, attempt_id, question_id]
        );
      } else {
        // Insert new answer
        await pool.execute(
          'INSERT INTO user_answers (attempt_id, question_id, user_answer, is_correct) VALUES (?, ?, ?, ?)',
          [attempt_id, question_id, user_answer, is_correct]
        );
      }

      res.json({
        message: 'Answer submitted successfully',
        is_correct
      });
    } catch (error) {
      console.error('Submit answer error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async finishAttempt(req, res) {
    try {
      const { attempt_id } = req.params;

      // Check if attempt exists and is in progress
      const [attempts] = await pool.execute(
        'SELECT id, user_id, session_id, total_questions FROM user_attempts WHERE id = ? AND status = "in_progress"',
        [attempt_id]
      );

      if (attempts.length === 0) {
        return res.status(404).json({ message: 'Attempt not found or not in progress' });
      }

      const attempt = attempts[0];

      // Check if attempt belongs to user
      if (attempt.user_id !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
      }

      // Calculate score
      const [scoreResult] = await pool.execute(
        'SELECT COUNT(*) as correct_answers FROM user_answers WHERE attempt_id = ? AND is_correct = true',
        [attempt_id]
      );

      const correct_answers = scoreResult[0].correct_answers;
      const score = Math.round((correct_answers / attempt.total_questions) * 100);

      // Update attempt
      await pool.execute(
        'UPDATE user_attempts SET status = "completed", finished_at = NOW(), score = ?, correct_answers = ? WHERE id = ?',
        [score, correct_answers, attempt_id]
      );

      res.json({
        message: 'Attempt finished successfully',
        result: {
          score,
          correct_answers,
          total_questions: attempt.total_questions,
          finished_at: new Date()
        }
      });
    } catch (error) {
      console.error('Finish attempt error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async getUserHistory(req, res) {
    try {
      const user_id = req.user.id;
      const { page = 1, limit = 10 } = req.query;

      const [attempts] = await pool.execute(`
        SELECT ua.*, ts.title, ts.duration_minutes
        FROM user_attempts ua
        LEFT JOIN tryout_sessions ts ON ua.session_id = ts.id
        WHERE ua.user_id = ?
        ORDER BY ua.started_at DESC
        LIMIT ? OFFSET ?
      `, [user_id, parseInt(limit), (parseInt(page) - 1) * parseInt(limit)]);

      res.json({
        message: 'User history retrieved successfully',
        attempts
      });
    } catch (error) {
      console.error('Get user history error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async getAttemptDetails(req, res) {
    try {
      const { attempt_id } = req.params;

      // Check if attempt exists and belongs to user
      const [attempts] = await pool.execute(
        'SELECT * FROM user_attempts WHERE id = ? AND user_id = ?',
        [attempt_id, req.user.id]
      );

      if (attempts.length === 0) {
        return res.status(404).json({ message: 'Attempt not found' });
      }

      const attempt = attempts[0];

      // Get user answers with questions
      const [answers] = await pool.execute(`
        SELECT ua.*, q.question_text, q.options, q.correct_answer, q.explanation
        FROM user_answers ua
        LEFT JOIN questions q ON ua.question_id = q.id
        WHERE ua.attempt_id = ?
        ORDER BY ua.answered_at
      `, [attempt_id]);

      // Format answers
      const formattedAnswers = answers.map(answer => ({
        ...answer,
        options: JSON.parse(answer.options)
      }));

      res.json({
        message: 'Attempt details retrieved successfully',
        attempt,
        answers: formattedAnswers
      });
    } catch (error) {
      console.error('Get attempt details error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

module.exports = TryoutController;
