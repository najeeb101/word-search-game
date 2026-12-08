// Friendly messages for Firebase Auth errors
// Firebase's own err.message reads like "Firebase: Error (auth/invalid-credential).",
// which players should never see.

const WRONG_LOGIN = 'Wrong email or password. Please try again.';

const AUTH_ERROR_MESSAGES = {
    'auth/invalid-credential': WRONG_LOGIN,
    'auth/wrong-password': WRONG_LOGIN,
    'auth/user-not-found': WRONG_LOGIN,
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/missing-email': 'Please enter your email address.',
    'auth/missing-password': 'Please enter your password.',
    'auth/email-already-in-use': 'An account with this email already exists. Try signing in instead.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/too-many-requests': 'Too many attempts. Please wait a few minutes, or reset your password.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/network-request-failed': 'No connection. Check your internet and try again.',
    'auth/operation-not-allowed': 'This sign-in option is not available right now.',
};

/**
 * Turn a Firebase Auth error into a message a player can understand
 * @param {Object} err - Error thrown by a Firebase Auth call
 * @returns {string} Friendly error message
 */
export const getAuthErrorMessage = (err) =>
    AUTH_ERROR_MESSAGES[err?.code] || 'Something went wrong. Please try again.';
