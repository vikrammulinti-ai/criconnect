const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ALLOWED_REGISTER_ROLES = ['viewer', 'player', 'scorer', 'organizer'];

export const validateRegisterInput = ({ name, email, password, role }) => {
  const errors = [];
  if (!name?.trim()) errors.push('Name is required');
  if (!email?.trim()) errors.push('Email is required');
  else if (!EMAIL_RE.test(email.trim())) errors.push('Invalid email address');
  if (!password) errors.push('Password is required');
  else if (password.length < 6) errors.push('Password must be at least 6 characters');
  if (role && !ALLOWED_REGISTER_ROLES.includes(role)) errors.push('Invalid role selected');
  return errors;
};

export const validateLoginInput = ({ email, password }) => {
  const errors = [];
  if (!email?.trim()) errors.push('Email is required');
  if (!password) errors.push('Password is required');
  return errors;
};
