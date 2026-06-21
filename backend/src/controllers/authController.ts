import { Request, Response } from 'express';
import prisma from '../config/database';
import { generateTokenPair, verifyRefreshToken } from '../config/jwt';
import { hashPassword, comparePassword, sanitizeUser } from '../utils/helpers';
import { createError } from '../middleware/errorHandler';

// POST /api/auth/register
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password, fullName, role = 'student' } = req.body;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      res.status(409).json({
        error: 'Conflict',
        message: 'An account with this email already exists.',
      });
      return;
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        fullName,
        role,
      },
    });

    const tokenPayload = { userId: user.id, email: user.email, role: user.role };
    const { accessToken, refreshToken } = generateTokenPair(tokenPayload);

    // Store refresh token
    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken },
    });

    // Track analytics
    await prisma.analyticsEvent.create({
      data: {
        userId: user.id,
        eventType: 'USER_REGISTERED',
        data: { email, role },
      },
    });

    res.status(201).json({
      message: 'Account created successfully',
      user: sanitizeUser(user as unknown as Record<string, unknown>),
      accessToken,
      refreshToken,
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Failed to create account' });
  }
};

// POST /api/auth/login
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      res.status(401).json({
        error: 'Unauthorized',
        message: 'Invalid email or password.',
      });
      return;
    }

    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      res.status(401).json({
        error: 'Unauthorized',
        message: 'Invalid email or password.',
      });
      return;
    }

    const tokenPayload = { userId: user.id, email: user.email, role: user.role };
    const { accessToken, refreshToken } = generateTokenPair(tokenPayload);

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken },
    });

    // Track login event
    await prisma.analyticsEvent.create({
      data: {
        userId: user.id,
        eventType: 'USER_LOGIN',
        data: { timestamp: new Date().toISOString() },
      },
    });

    res.json({
      message: 'Login successful',
      user: sanitizeUser(user as unknown as Record<string, unknown>),
      accessToken,
      refreshToken,
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Login failed' });
  }
};

// POST /api/auth/logout
export const logout = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.body;

    if (userId) {
      await prisma.user.update({
        where: { id: userId },
        data: { refreshToken: null },
      });
    }

    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Logout failed' });
  }
};

// POST /api/auth/refresh
export const refreshToken = async (req: Request, res: Response): Promise<void> => {
  try {
    const { refreshToken: token } = req.body;

    if (!token) {
      res.status(400).json({ error: 'Bad Request', message: 'Refresh token is required.' });
      return;
    }

    let decoded;
    try {
      decoded = verifyRefreshToken(token);
    } catch {
      res.status(401).json({ error: 'Unauthorized', message: 'Invalid or expired refresh token.' });
      return;
    }

    const user = await prisma.user.findUnique({ where: { id: decoded.userId } });
    if (!user || user.refreshToken !== token) {
      res.status(401).json({ error: 'Unauthorized', message: 'Refresh token mismatch or user not found.' });
      return;
    }

    const tokenPayload = { userId: user.id, email: user.email, role: user.role };
    const { accessToken, refreshToken: newRefreshToken } = generateTokenPair(tokenPayload);

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken: newRefreshToken },
    });

    res.json({
      message: 'Token refreshed successfully',
      accessToken,
      refreshToken: newRefreshToken,
    });
  } catch (error) {
    console.error('Refresh token error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Token refresh failed' });
  }
};

// POST /api/auth/forgot-password
export const forgotPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });

    // Always return 200 to prevent email enumeration
    if (!user) {
      res.json({ message: 'If that email exists, a password reset link has been sent.' });
      return;
    }

    // In production, generate a reset token and send an email
    // For now, we simulate the behavior
    console.log(`[DEV] Password reset requested for: ${email}`);

    res.json({
      message: 'If that email exists, a password reset link has been sent.',
      // DEV ONLY: In production, remove this
      ...(process.env.NODE_ENV === 'development' && {
        devNote: 'In production, an email would be sent with a reset link.',
      }),
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ error: 'Internal Server Error', message: 'Request failed' });
  }
};
