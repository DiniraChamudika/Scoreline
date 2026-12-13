import { loginSchema, registerSchema } from '../src/utils/validation';

describe('Form Validation Schemas', () => {
  it('accepts valid login credentials', () => {
    const result = loginSchema.safeParse({
      username: 'emilys',
      password: 'password123',
    });
    expect(result.success).toBe(true);
  });

  it('rejects short username and password on login', () => {
    const result = loginSchema.safeParse({
      username: 'ab',
      password: '123',
    });
    expect(result.success).toBe(false);
  });

  it('validates registration fields including email format', () => {
    const valid = registerSchema.safeParse({
      firstName: 'Alex',
      lastName: 'Morgan',
      username: 'alexm',
      email: 'alex@example.com',
      password: 'secret123',
    });
    expect(valid.success).toBe(true);

    const invalidEmail = registerSchema.safeParse({
      firstName: 'Alex',
      lastName: 'Morgan',
      username: 'alexm',
      email: 'not-an-email',
      password: 'secret123',
    });
    expect(invalidEmail.success).toBe(false);
  });
});

