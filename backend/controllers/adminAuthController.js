const pool = require('../config/database');
const { generateToken, hashPassword, comparePassword } = require('../utils/helpers');

class AdminAuthController {
  static async register(req, res) {
    try {
      const { username, email, password, full_name, role } = req.body;

      // Check if admin already exists
      const [existingAdmins] = await pool.execute(
        'SELECT id FROM admins WHERE username = ? OR email = ?',
        [username, email]
      );

      if (existingAdmins.length > 0) {
        return res.status(400).json({ message: 'Username or email already exists' });
      }

      // Hash password
      const hashedPassword = await hashPassword(password);

      // Insert new admin
      const [result] = await pool.execute(
        'INSERT INTO admins (username, email, password, full_name, role) VALUES (?, ?, ?, ?, ?)',
        [username, email, hashedPassword, full_name, role]
      );

      // Generate token
      const token = generateToken({
        id: result.insertId,
        username,
        email,
        role: 'admin',
        adminRole: role
      });

      res.status(201).json({
        message: 'Admin registered successfully',
        token,
        admin: {
          id: result.insertId,
          username,
          email,
          full_name,
          role
        }
      });
    } catch (error) {
      console.error('Admin registration error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async login(req, res) {
    try {
      const { username, password } = req.body;

      // Find admin
      const [admins] = await pool.execute(
        'SELECT id, username, email, password, full_name, role FROM admins WHERE username = ? OR email = ?',
        [username, username]
      );

      if (admins.length === 0) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const admin = admins[0];

      // Check password
      const isValidPassword = await comparePassword(password, admin.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      // Generate token
      const token = generateToken({
        id: admin.id,
        username: admin.username,
        email: admin.email,
        role: 'admin',
        adminRole: admin.role
      });

      res.json({
        message: 'Admin login successful',
        token,
        admin: {
          id: admin.id,
          username: admin.username,
          email: admin.email,
          full_name: admin.full_name,
          role: admin.role
        }
      });
    } catch (error) {
      console.error('Admin login error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async getProfile(req, res) {
    try {
      const [admins] = await pool.execute(
        'SELECT id, username, email, full_name, role, created_at FROM admins WHERE id = ?',
        [req.user.id]
      );

      if (admins.length === 0) {
        return res.status(404).json({ message: 'Admin not found' });
      }

      res.json({
        message: 'Admin profile retrieved successfully',
        admin: admins[0]
      });
    } catch (error) {
      console.error('Get admin profile error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  static async getAllAdmins(req, res) {
    try {
      const [admins] = await pool.execute(
        'SELECT id, username, email, full_name, role, created_at FROM admins ORDER BY created_at DESC'
      );

      res.json({
        message: 'Admins retrieved successfully',
        admins
      });
    } catch (error) {
      console.error('Get all admins error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

module.exports = AdminAuthController;
