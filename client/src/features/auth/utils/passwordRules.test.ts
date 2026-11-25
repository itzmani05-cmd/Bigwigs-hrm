import { describe, expect, it } from 'vitest'
import { getPasswordStrength, newPasswordSchema } from './passwordRules'

const message = (value: string) => {
  const result = newPasswordSchema.safeParse(value)
  return result.success ? null : result.error.issues[0].message
}

describe('newPasswordSchema', () => {
  it('accepts a password with a letter and a number', () => {
    expect(message('Password1')).toBeNull()
  })

  it.each([
    ['Pass1', 'Must be at least 8 characters.'],
    ['12345678', 'Must contain a letter.'],
    ['Passwordonly', 'Must contain a number.'],
    ['a1'.repeat(40), 'Must be at most 72 characters.'],
  ])('rejects %s', (value, expected) => {
    expect(message(value)).toBe(expected)
  })
})

describe('getPasswordStrength', () => {
  it('scores longer, more varied passwords higher', () => {
    expect(getPasswordStrength('').score).toBe(0)
    expect(getPasswordStrength('abc').score).toBeLessThan(getPasswordStrength('Password1').score)
    expect(getPasswordStrength('Password1').score).toBeLessThan(getPasswordStrength('Correct-Horse-Battery-9').score)
    expect(getPasswordStrength('Correct-Horse-Battery-9').label).toBe('Strong')
  })
})
