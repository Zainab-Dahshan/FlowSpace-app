/**
 * @jest-environment jsdom
 */
const { renderHook, act } = require('@testing-library/react');
const useLocalStorage = require('./useLocalStorage');

// Create a proper localStorage mock that actually stores data
let storage = {};
const localStorageMock = {
  getItem: jest.fn((key) => storage[key] || null),
  setItem: jest.fn((key, value) => {
    storage[key] = value;
  }),
  removeItem: jest.fn((key) => {
    delete storage[key];
  }),
  clear: jest.fn(() => {
    storage = {};
  }),
};

// Replace the global localStorage properly
Object.defineProperty(global, 'localStorage', {
  value: localStorageMock,
  writable: true
});

describe('useLocalStorage', () => {
  beforeEach(() => {
    // Clear the actual storage and reset mocks
    storage = {};
    jest.clearAllMocks();
  });

  it('should return initial value if localStorage is empty', () => {
    const { result } = renderHook(() => useLocalStorage('testKey', 'initial'));

    expect(result.current[0]).toBe('initial');
    expect(localStorageMock.getItem).toHaveBeenCalledWith('testKey');
  });

  it('should return value from localStorage if exists', () => {
    // Set up actual data in storage
    storage['testKey'] = JSON.stringify('storedValue');

    const { result } = renderHook(() => useLocalStorage('testKey', 'initial'));

    expect(result.current[0]).toBe('storedValue');
    expect(localStorageMock.getItem).toHaveBeenCalledWith('testKey');
  });

  it('should handle JSON parse error and return initial value', () => {
    // Set invalid JSON in storage
    storage['testKey'] = 'invalid json';

    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    const { result } = renderHook(() => useLocalStorage('testKey', 'initial'));

    expect(result.current[0]).toBe('initial');
    expect(consoleSpy).toHaveBeenCalledWith('Error reading localStorage key "testKey":', expect.any(Error));

    consoleSpy.mockRestore();
  });

  it('should set value and update localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('testKey', 'initial'));

    act(() => {
      result.current[1]('newValue');
    });

    expect(result.current[0]).toBe('newValue');
    expect(localStorageMock.setItem).toHaveBeenCalledWith('testKey', JSON.stringify('newValue'));
  });

  it('should handle function as setValue', () => {
    // Set initial value in storage
    storage['testKey'] = JSON.stringify(5);

    const { result } = renderHook(() => useLocalStorage('testKey', 0));

    act(() => {
      result.current[1](prev => prev + 1);
    });

    expect(result.current[0]).toBe(6);
    expect(localStorageMock.setItem).toHaveBeenCalledWith('testKey', JSON.stringify(6));
  });

  it('should handle JSON stringify error', () => {
    const circularRef = {};
    circularRef.self = circularRef;

    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    const { result } = renderHook(() => useLocalStorage('testKey', 'initial'));

    act(() => {
      result.current[1](circularRef);
    });

    expect(consoleSpy).toHaveBeenCalledWith('Error setting localStorage key "testKey":', expect.any(TypeError));
    expect(result.current[0]).toBe('initial'); // Should maintain initial value

    consoleSpy.mockRestore();
  });
});