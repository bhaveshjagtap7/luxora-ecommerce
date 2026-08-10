import prisma from '../config/prisma.js';
import { verifyAccessToken } from '../utils/token.js';

export const protect = async (req, res, next) => {
  try {
    let token;
    
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies && req.cookies.accessToken) {
      token = req.cookies.accessToken;
    }

    if (!token) {
      return res.status(401).json({ success: false, message: 'Authentication required. Token missing.' });
    }

    const decoded = verifyAccessToken(token);
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isVerified: true,
        avatar: true,
        phone: true,
        userRoles: {
          include: { role: true }
        }
      },
    });

    if (!user) {
      return res.status(401).json({ success: false, message: 'User belonging to this token no longer exists.' });
    }

    req.user = user;
    next();
  } catch (error) {
    console.warn('Authentication middleware check failed:', error.message);
    return res.status(401).json({ success: false, message: 'Not authorized. Token expired or invalid.' });
  }
};

export const optionalAuth = async (req, res, next) => {
  try {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies && req.cookies.accessToken) {
      token = req.cookies.accessToken;
    }

    if (token) {
      const decoded = verifyAccessToken(token);
      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
        select: { id: true, name: true, email: true, role: true },
      });
      if (user) req.user = user;
    }
  } catch (_err) {
    // Ignore error for optional auth
  }
  next();
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(403).json({ success: false, message: 'Authorization required.' });
    }
    if (req.user.role === 'ADMIN' || req.user.role === 'SUPER_ADMIN' || roles.includes(req.user.role)) {
      return next();
    }
    return res.status(403).json({
      success: false,
      message: `Role (${req.user.role}) is not permitted to access this resource.`,
    });
  };
};

export const requirePermission = (permissionKey) => {
  return (req, res, next) => {
    if (!req.user) return res.status(403).json({ success: false, message: 'Permission denied.' });

    // ADMIN has all permissions
    if (req.user.role === 'ADMIN' || req.user.role === 'SUPER_ADMIN') return next();

    // Check userRoles permission strings
    let hasPerm = false;
    if (req.user.userRoles) {
      for (const ur of req.user.userRoles) {
        if (ur.role && ur.role.permissions) {
          try {
            const perms = JSON.parse(ur.role.permissions);
            if (Array.isArray(perms) && perms.includes(permissionKey)) {
              hasPerm = true;
              break;
            }
          } catch (_e) {
            if (ur.role.permissions === permissionKey) hasPerm = true;
          }
        }
      }
    }

    if (hasPerm) return next();

    return res.status(403).json({
      success: false,
      message: `Permission '${permissionKey}' is required for this action.`
    });
  };
};
