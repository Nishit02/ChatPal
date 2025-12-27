const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'secret';
const TOKEN_EXPIRES_IN = '30d';

const sanitizeUser = (userDoc) => {
  if (!userDoc) return null;
  const obj = userDoc.toJSON ? userDoc.toJSON() : userDoc.toObject ? userDoc.toObject() : userDoc;
  if (obj._id) {
    obj.id = obj._id.toString();
    delete obj._id;
  }
  delete obj.passwordHash;
  delete obj.password;
  return obj;
};

const formatPhone = (phone) => {
  if (!phone || typeof phone !== 'string') return '';
  const digits = phone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`;
  return `+${digits}`;
};

const isValidPhone = (phone) => /^\+?[\d\s\-()]{10,}$/.test((phone || '').replace(/\s/g, ''));
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((email || '').trim());

const register = async (req, res) => {
  try {
    console.log('📝 Register request received:', JSON.stringify(req.body).substring(0, 100));
    
    // Check database connection first
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState !== 1) {
      console.error('❌ Database not connected. State:', mongoose.connection.readyState);
      return res.status(503).json({
        success: false,
        message: 'Database connection not available. Please try again in a moment.',
        error: 'DATABASE_NOT_CONNECTED'
      });
    }
    
    const { fullName, username, email, phoneNumber, password } = req.body || {};
    const trimmedName = (fullName || '').trim();
    const normalizedUsername = (username || '').trim().toLowerCase();
    const normalizedEmail = (email || '').trim().toLowerCase() || undefined;
    const normalizedPhone = phoneNumber ? formatPhone(phoneNumber) : undefined;

    if (!trimmedName) {
      return res.status(400).json({ success: false, message: 'fullName is required' });
    }
    if (!normalizedUsername) {
      return res.status(400).json({ success: false, message: 'username is required' });
    }
    if (!password || password.length < 6) {
      return res.status(400).json({ success: false, message: 'password must be at least 6 characters' });
    }
    if (!normalizedEmail && !normalizedPhone) {
      return res.status(400).json({ success: false, message: 'email or phoneNumber is required' });
    }
    if (normalizedEmail && !isValidEmail(normalizedEmail)) {
      return res.status(400).json({ success: false, message: 'invalid email format' });
    }
    if (normalizedPhone && !isValidPhone(normalizedPhone)) {
      return res.status(400).json({ success: false, message: 'invalid phone number format' });
    }

    // Uniqueness checks (with timeout protection)
    const existing = await User.findOne({
      $or: [
        { username: normalizedUsername },
        ...(normalizedEmail ? [{ email: normalizedEmail }] : []),
        ...(normalizedPhone ? [{ phoneNumber: normalizedPhone }] : []),
      ],
    }).maxTimeMS(10000); // 10 second timeout for query
    if (existing) {
      return res.status(400).json({ success: false, message: 'Username, email, or phone number already in use' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      fullName: trimmedName,
      username: normalizedUsername,
      email: normalizedEmail,
      phoneNumber: normalizedPhone,
      passwordHash,
      isOnline: false,
      lastSeen: new Date(),
    });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: TOKEN_EXPIRES_IN });
    const safeUser = sanitizeUser(user);

    return res.status(201).json({
      success: true,
      data: {
        token,
        user: safeUser,
      },
      // Backward-compatibility fields for existing frontend clients
      token,
      user: safeUser,
    });
  } catch (err) {
    console.error('❌ Register error:', err.message);
    console.error('Error type:', err.constructor.name);
    console.error('Error code:', err.code);
    console.error('Full error:', err);
    console.error('Stack:', err.stack);
    
    // Check for MongoDB authentication errors
    const isAuthError = err.message?.toLowerCase().includes('auth required') || 
                       err.message?.toLowerCase().includes('authentication failed') ||
                       err.code === 8000 ||
                       err.codeName === 'AuthenticationFailed';
    
    if (isAuthError) {
      console.error('❌ MongoDB authentication error in register!');
      return res.status(503).json({
        success: false,
        message: 'Database authentication failed. Please contact administrator.',
        error: 'DATABASE_AUTH_ERROR',
        details: 'MongoDB credentials are incorrect. Check MONGO_URI in environment variables.'
      });
    }
    
    // #region agent log
    const fs = require('fs');
    const path = require('path');
    const logPath = path.join(__dirname, '..', '..', '.cursor', 'debug.log');
    try {
      const logEntry = JSON.stringify({
        location:'auth.controller.js:register:error',
        message:'Register error caught',
        data:{
          message:err.message,
          name:err.name,
          type:err.constructor.name,
          code:err.code,
          codeName:err.codeName,
          isAuthError:isAuthError,
          keyPattern:err.keyPattern,
          correlationID:err.message?.match(/correlationID\s*=\s*([a-f0-9]+)/i)?.[1],
          stack:err.stack?.substring(0,300)
        },
        timestamp:Date.now(),
        sessionId:'debug-session',
        runId:'internal-server-error',
        hypothesisId:'A,B,C'
      })+'\n';
      fs.appendFileSync(logPath, logEntry);
    } catch(e){}
    // #endregion
    
    // Handle duplicate key errors explicitly
    if (err?.code === 11000 && err?.keyPattern) {
      const field = Object.keys(err.keyPattern)[0];
      return res.status(400).json({ success: false, message: `${field} already exists` });
    }
    return res.status(500).json({ 
      success: false, 
      message: 'Internal server error: ' + err.message,
      error: err.name || 'Error'
    });
  }
};

const login = async (req, res) => {
  try {
    console.log('📝 Login request received');
    
    // Check database connection first
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState !== 1) {
      console.error('❌ Database not connected. State:', mongoose.connection.readyState);
      return res.status(503).json({
        success: false,
        message: 'Database connection not available. Please try again in a moment.',
        error: 'DATABASE_NOT_CONNECTED'
      });
    }
    
    const { identifier, password } = req.body || {};
    const trimmedIdentifier = (identifier || '').trim();
    
    if (!trimmedIdentifier || !password) {
      console.log('❌ Missing required fields:', { hasIdentifier: !!trimmedIdentifier, hasPassword: !!password });
      return res.status(400).json({ success: false, message: 'identifier and password are required' });
    }

    console.log('🔍 Attempting login for identifier:', trimmedIdentifier.substring(0, 10) + '...');

    // Normalize identifier for searching
    const normalizedIdentifier = trimmedIdentifier.toLowerCase();
    const maybeEmail = isValidEmail(trimmedIdentifier) ? normalizedIdentifier : null;
    const maybePhone = isValidPhone(trimmedIdentifier) ? formatPhone(trimmedIdentifier) : null;

    // Build search query - try multiple formats
    const searchQuery = {
      $or: [
        { username: normalizedIdentifier }, // Username is case-insensitive (stored lowercase)
      ]
    };

    // Add email if it looks like an email
    if (maybeEmail) {
      searchQuery.$or.push({ email: maybeEmail });
    }

    // Add phone if it looks like a phone number
    if (maybePhone) {
      searchQuery.$or.push({ phoneNumber: maybePhone });
      // Also try without + prefix in case it was stored differently
      const phoneWithoutPlus = maybePhone.replace(/^\+/, '');
      if (phoneWithoutPlus !== maybePhone) {
        searchQuery.$or.push({ phoneNumber: phoneWithoutPlus });
      }
    }

    console.log('🔍 Login search query:', JSON.stringify(searchQuery));

    const user = await User.findOne(searchQuery).maxTimeMS(10000); // 10 second timeout for query

    if (!user) {
      console.log('❌ User not found for identifier:', trimmedIdentifier);
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }

    if (!user.passwordHash) {
      console.error('❌ User found but has no password hash:', user._id);
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }

    // Compare password
    let match = false;
    try {
      match = await bcrypt.compare(password, user.passwordHash);
      console.log('🔐 Password match result:', match ? '✅ Match' : '❌ No match');
    } catch (bcryptErr) {
      console.error('❌ Bcrypt comparison error:', bcryptErr);
      return res.status(500).json({ 
        success: false, 
        message: 'Error verifying password. Please try again.' 
      });
    }

    if (!match) {
      console.log('❌ Password mismatch for user:', user.username);
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: TOKEN_EXPIRES_IN });
    const safeUser = sanitizeUser(user);

    return res.status(200).json({
      success: true,
      data: {
        token,
        user: safeUser,
      },
      // Backward-compatibility fields for existing frontend clients
      token,
      user: safeUser,
    });
  } catch (err) {
    console.error('❌ Login error:', err.message);
    console.error('Error type:', err.constructor.name);
    console.error('Error code:', err.code);
    console.error('Full error:', err);
    console.error('Stack:', err.stack);
    
    // Check for MongoDB authentication errors
    const isAuthError = err.message?.toLowerCase().includes('auth required') || 
                       err.message?.toLowerCase().includes('authentication failed') ||
                       err.code === 8000 ||
                       err.codeName === 'AuthenticationFailed';
    
    if (isAuthError) {
      console.error('❌ MongoDB authentication error in login!');
      return res.status(503).json({
        success: false,
        message: 'Database authentication failed. Please contact administrator.',
        error: 'DATABASE_AUTH_ERROR',
        details: 'MongoDB credentials are incorrect. Check MONGO_URI in environment variables.'
      });
    }
    
    // #region agent log
    const fs = require('fs');
    const path = require('path');
    const logPath = path.join(__dirname, '..', '..', '.cursor', 'debug.log');
    try {
      const logEntry = JSON.stringify({
        location:'auth.controller.js:login:error',
        message:'Login error caught',
        data:{
          message:err.message,
          name:err.name,
          type:err.constructor.name,
          code:err.code,
          codeName:err.codeName,
          isAuthError:isAuthError,
          correlationID:err.message?.match(/correlationID\s*=\s*([a-f0-9]+)/i)?.[1],
          stack:err.stack?.substring(0,300)
        },
        timestamp:Date.now(),
        sessionId:'debug-session',
        runId:'internal-server-error',
        hypothesisId:'A,B,C'
      })+'\n';
      fs.appendFileSync(logPath, logEntry);
    } catch(e){}
    // #endregion
    
    return res.status(500).json({ 
      success: false, 
      message: 'Internal server error: ' + (err.message || 'Unknown error'),
      error: err.name || 'Error'
    });
  }
};

const me = async (req, res) => {
  try {
    // req.user is already the full user document from authMiddleware
    const user = req.user;
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    const safeUser = sanitizeUser(user);
    return res.status(200).json({ success: true, data: safeUser, user: safeUser });
  } catch (err) {
    console.error('Get me error:', err);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

module.exports = {
  register,
  login,
  me,
};

