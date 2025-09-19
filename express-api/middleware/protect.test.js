const protect = require('./protect');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');

// Mock jwt.verify
jest.mock('jsonwebtoken', () => ({
  verify: jest.fn(),
}));

// Mock PrismaClient
jest.mock('@prisma/client', () => ({
  PrismaClient: jest.fn(() => ({
    user: {
      findUnique: jest.fn(),
    },
  })),
}));

const mockPrisma = new PrismaClient();

describe('authenticateToken middleware', () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      headers: {},
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    next = jest.fn();

    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  // Test case 1: Missing authorization header
  test('should return 401 if no authorization header is present', async () => {
    await protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ message: 'Not authorized, no token' });
    expect(next).not.toHaveBeenCalled();
  });

  // Test case 2: Invalid/expired JWT
  test('should return 401 if token is invalid or expired', async () => {
    req.headers.authorization = 'Bearer invalidtoken';
    jwt.verify.mockImplementation(() => {
      throw new Error('Token verification failed');
    });

    await protect(req, res, next);

    expect(jwt.verify).toHaveBeenCalledWith('invalidtoken', process.env.JWT_SECRET);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ message: 'Not authorized, token failed' });
    expect(next).not.toHaveBeenCalled();
  });

  // Test case 3: Valid JWT in the header
  test('should call next() and attach user to req if token is valid', async () => {
    const mockToken = 'validtoken';
    const mockDecoded = { id: 'user123' };
    const mockUser = { id: 'user123', email: 'test@example.com' };

    req.headers.authorization = `Bearer ${mockToken}`;
    jwt.verify.mockReturnValue(mockDecoded);
    mockPrisma.user.findUnique.mockResolvedValue(mockUser);

    await protect(req, res, next);

    expect(jwt.verify).toHaveBeenCalledWith(mockToken, process.env.JWT_SECRET);
    expect(mockPrisma.user.findUnique).toHaveBeenCalledWith({
      where: { id: mockDecoded.id },
      select: { id: true, email: true },
    });
    expect(req.user).toEqual(mockUser);
    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
  });

  test('should return 401 if user not found after valid token', async () => {
    const mockToken = 'validtoken';
    const mockDecoded = { id: 'user123' };

    req.headers.authorization = `Bearer ${mockToken}`;
    jwt.verify.mockReturnValue(mockDecoded);
    mockPrisma.user.findUnique.mockResolvedValue(null); // User not found

    await protect(req, res, next);

    expect(jwt.verify).toHaveBeenCalledWith(mockToken, process.env.JWT_SECRET);
    expect(mockPrisma.user.findUnique).toHaveBeenCalledWith({
      where: { id: mockDecoded.id },
      select: { id: true, email: true },
    });
    expect(req.user).toBeUndefined();
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ message: 'Not authorized, user not found' });
    expect(next).not.toHaveBeenCalled();
  });

  test('should return 401 if authorization header is present but not in "Bearer <token>" format', async () => {
    req.headers.authorization = 'Token invalidformat';

    await protect(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ message: 'Not authorized, no token' });
    expect(next).not.toHaveBeenCalled();
  });
});
