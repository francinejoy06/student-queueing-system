const { validateRegistration } = require('../utils/validation');

const valid = {
  fullName: 'Ana Reyes',
  email: 'ana@school.edu',
  password: 'password123',
  confirmPassword: 'password123',
};

describe('validateRegistration', () => {
  it('accepts valid input', () => {
    expect(validateRegistration(valid)).toBeNull();
  });

  it('rejects a name that is too short', () => {
    expect(validateRegistration({ ...valid, fullName: 'A' })).toMatch(/full name/);
  });

  it('rejects a name longer than 100 characters', () => {
    expect(validateRegistration({ ...valid, fullName: 'a'.repeat(101) })).toMatch(/full name/);
  });

  it('rejects invalid emails', () => {
    expect(validateRegistration({ ...valid, email: 'abc' })).toMatch(/valid email/);
    expect(validateRegistration({ ...valid, email: 'abc@' })).toMatch(/valid email/);
  });

  it('rejects a password shorter than 8 characters', () => {
    expect(validateRegistration({ ...valid, password: 'short', confirmPassword: 'short' }))
      .toMatch(/at least 8/);
  });

  it('rejects a password longer than 72 bytes', () => {
    const long = 'a'.repeat(73);
    expect(validateRegistration({ ...valid, password: long, confirmPassword: long }))
      .toMatch(/72 bytes/);
  });

  it('rejects mismatched passwords', () => {
    expect(validateRegistration({ ...valid, confirmPassword: 'different123' }))
      .toMatch(/do not match/);
  });
});