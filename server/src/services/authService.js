import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import User from '../models/User.js';
import config from '../config/env.js';

class AuthService {
  generateAccessToken(user) {
    return jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      config.JWT_SECRET,
      { expiresIn: config.JWT_EXPIRES_IN }
    );
  }

  generateRefreshToken() {
    return crypto.randomBytes(40).toString('hex');
  }

  async signup({ email, password, role, displayName }) {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      const error = new Error('Email already registered');
      error.statusCode = 409;
      throw error;
    }

    const user = await User.create({
      email,
      password,
      role,
      profile: { displayName: displayName || email.split('@')[0] },
    });

    const accessToken = this.generateAccessToken(user);
    const refreshToken = this.generateRefreshToken();
    const refreshExpiry = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days

    user.refreshTokens.push({ token: refreshToken, expiresAt: refreshExpiry });
    await user.save();

    return { user: this.sanitizeUser(user), accessToken, refreshToken };
  }

  async login({ email, password }) {
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      const error = new Error('Invalid email or password');
      error.statusCode = 401;
      throw error;
    }

    const accessToken = this.generateAccessToken(user);
    const refreshToken = this.generateRefreshToken();
    const refreshExpiry = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    user.cleanExpiredTokens();
    user.refreshTokens.push({ token: refreshToken, expiresAt: refreshExpiry });
    await user.save();

    return { user: this.sanitizeUser(user), accessToken, refreshToken };
  }

  async refreshAccessToken(refreshToken) {
    const user = await User.findOne({
      'refreshTokens.token': refreshToken,
      'refreshTokens.expiresAt': { $gt: new Date() },
    });

    if (!user) {
      const error = new Error('Invalid or expired refresh token');
      error.statusCode = 401;
      throw error;
    }

    const accessToken = this.generateAccessToken(user);
    return { accessToken };
  }

  async logout(userId, refreshToken) {
    await User.findByIdAndUpdate(userId, {
      $pull: { refreshTokens: { token: refreshToken } },
    });
  }

  async requestPasswordReset(email) {
    const user = await User.findOne({ email });
    if (!user) return null; // Don't reveal if email exists

    const resetToken = crypto.randomBytes(32).toString('hex');
    user.passwordResetToken = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex');
    user.passwordResetExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    await user.save();

    return resetToken;
  }

  async resetPassword(token, newPassword) {
    const hashedToken = crypto
      .createHash('sha256')
      .update(token)
      .digest('hex');

    const user = await User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: new Date() },
    });

    if (!user) {
      const error = new Error('Invalid or expired reset token');
      error.statusCode = 400;
      throw error;
    }

    user.password = newPassword;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    user.refreshTokens = []; // Invalidate all sessions
    await user.save();

    return this.sanitizeUser(user);
  }

  sanitizeUser(user) {
    const obj = user.toObject();
    delete obj.password;
    delete obj.refreshTokens;
    delete obj.passwordResetToken;
    delete obj.passwordResetExpires;
    return obj;
  }
}

export default new AuthService();
