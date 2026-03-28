import { describe, it, expect } from 'vitest';
import { api } from './api';

describe('API Service', () => {
  it('deve ter a baseURL configurada apontando para a API local', () => {
    expect(api.defaults.baseURL).toBe('http://localhost:5000');
  });
});