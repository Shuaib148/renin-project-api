import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { Op } from 'sequelize';
import User from '../models/User.model.js';
import { sendEmail } from '../services/email.service.js';

// Generate JWT Token
const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE || '30d' }
  );
};

// Send token response
const sendTokenResponse = (user, statusCode, res) => {
  const token = generateToken(user);

  const cookieOptions = {
    expires: new Date(
      Date.now() + (parseInt(process.env.JWT_COOKIE_EXPIRE) || 30) * 24 * 60 * 60 * 1000
    ),
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
  };

  res
    .status(statusCode)
    .cookie('token', token, cookieOptions)
    .json({
      success: true,
      token,
      user: user.toJSON(),
    });
};

export const authController = {
  // @desc    Register user
  // @route   POST /api/auth/register
  // @access  Public
  register: async (req, res, next) => {
    try {
      const { email, password, firstName, lastName, phone } = req.body;

      // Check if user exists
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'User already exists with this email',
        });
      }

      // Create user
      const user = await User.create({
        email,
        password,
        firstName,
        lastName,
        phone,
      });

      // Send welcome email
      try {
        await sendEmail({
          to: user.email,
          subject: 'Welcome to Rinen Corporation',
          html: `
            <h1>Welcome ${user.firstName}!</h1>
            <p>Thank you for registering with Rinen Corporation.</p>
            <p>We're excited to have you with us.</p>
          `,
        });
      } catch (emailError) {
        console.error('Error sending welcome email:', emailError);
      }

      sendTokenResponse(user, 201, res);
    } catch (error) {
      next(error);
    }
  },

  // @desc    Login user
  // @route   POST /api/auth/login
  // @access  Public
  login: async (req, res, next) => {
    try {
      const { email, password } = req.body;

      // Validate input
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Please provide email and password',
        });
      }

      // Find user
      const user = await User.findOne({ where: { email } });
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials',
        });
      }

      // Check if user is active
      if (!user.isActive) {
        return res.status(403).json({
          success: false,
          message: 'Your account has been deactivated',
        });
      }

      // Check password
      const isPasswordMatch = await user.comparePassword(password);
      if (!isPasswordMatch) {
        return res.status(401).json({
          success: false,
          message: 'Invalid credentials',
        });
      }

      // Update last login
      await user.update({ lastLoginAt: new Date() });

      sendTokenResponse(user, 200, res);
    } catch (error) {
      next(error);
    }
  },

  // @desc    Logout user / clear cookie
  // @route   POST /api/auth/logout
  // @access  Private
  logout: (req, res) => {
    res.cookie('token', 'none', {
      expires: new Date(Date.now() + 10 * 1000),
      httpOnly: true,
    });

    res.status(200).json({
      success: true,
      message: 'Logged out successfully',
    });
  },

  // @desc    Get current logged in user
  // @route   GET /api/auth/me
  // @access  Private
  getMe: async (req, res, next) => {
    try {
      const user = await User.findByPk(req.user.id);

      res.status(200).json({
        success: true,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  },

  // @desc    Forgot password
  // @route   POST /api/auth/forgot-password
  // @access  Public
  forgotPassword: async (req, res, next) => {
    try {
      const { email } = req.body;

      const user = await User.findOne({ where: { email } });
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'No user found with this email',
        });
      }

      // Generate reset token
      const resetToken = crypto.randomBytes(32).toString('hex');
      const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');

      // Set reset token and expiry
      await user.update({
        resetPasswordToken: hashedToken,
        resetPasswordExpire: Date.now() + 60 * 60 * 1000, // 1 hour
      });

      // Create reset URL
      const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

      // Send email
      try {
        await sendEmail({
          to: user.email,
          subject: 'Password Reset Request',
          html: `
            <h2>Password Reset Request</h2>
            <p>You requested a password reset. Click the link below to reset your password:</p>
            <a href="${resetUrl}" style="display: inline-block; padding: 12px 24px; background-color: #8B6B5C; color: white; text-decoration: none; border-radius: 8px; margin: 16px 0;">Reset Password</a>
            <p>This link will expire in 1 hour.</p>
            <p>If you didn't request this, please ignore this email.</p>
          `,
        });

        res.status(200).json({
          success: true,
          message: 'Password reset email sent',
        });
      } catch (emailError) {
        await user.update({
          resetPasswordToken: null,
          resetPasswordExpire: null,
        });

        return res.status(500).json({
          success: false,
          message: 'Error sending email',
        });
      }
    } catch (error) {
      next(error);
    }
  },

  // @desc    Reset password
  // @route   POST /api/auth/reset-password/:token
  // @access  Public
  resetPassword: async (req, res, next) => {
    try {
      const { token } = req.params;
      const { password } = req.body;

      // Hash token
      const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

      // Find user with valid token
      const user = await User.findOne({
        where: {
          resetPasswordToken: hashedToken,
          resetPasswordExpire: { [Op.gt]: Date.now() },
        },
      });

      if (!user) {
        return res.status(400).json({
          success: false,
          message: 'Invalid or expired reset token',
        });
      }

      // Set new password
      user.password = password;
      user.resetPasswordToken = null;
      user.resetPasswordExpire = null;
      await user.save();

      sendTokenResponse(user, 200, res);
    } catch (error) {
      next(error);
    }
  },

  // @desc    Update user profile
  // @route   PUT /api/auth/update-profile
  // @access  Private
  updateProfile: async (req, res, next) => {
    try {
      const { firstName, lastName, phone, preferredLanguage, preferredCurrency } = req.body;

      const user = await User.findByPk(req.user.id);

      if (firstName) user.firstName = firstName;
      if (lastName) user.lastName = lastName;
      if (phone) user.phone = phone;
      if (preferredLanguage) user.preferredLanguage = preferredLanguage;
      if (preferredCurrency) user.preferredCurrency = preferredCurrency;

      await user.save();

      res.status(200).json({
        success: true,
        data: user,
      });
    } catch (error) {
      next(error);
    }
  },

  // @desc    Change password
  // @route   PUT /api/auth/change-password
  // @access  Private
  changePassword: async (req, res, next) => {
    try {
      const { currentPassword, newPassword } = req.body;

      const user = await User.findByPk(req.user.id);

      // Check current password
      const isMatch = await user.comparePassword(currentPassword);
      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: 'Current password is incorrect',
        });
      }

      // Update password
      user.password = newPassword;
      await user.save();

      sendTokenResponse(user, 200, res);
    } catch (error) {
      next(error);
    }
  },
};
