import { describe, expect, it } from 'vitest'
import { bankSchema, personalSchema } from './setupSchemas'

/** The account-setup gate: personal and bank details are required; no document is part of either step. */
const personal = {
  dateOfBirth: '1990-03-15',
  gender: 'Male',
  bloodGroup: '',
  phone: '98765 43210',
  personalEmail: '',
  addressLine1: '12 North Street',
  city: 'Trichy',
  state: 'Tamil Nadu',
  postalCode: '620012',
  sameAddress: true,
  permanentAddress: '',
  ecName: 'Meena',
  ecRelationship: 'Mother',
  ecPhone: '9876500000',
}

const bank = {
  accountHolderName: 'R Sharma',
  bankName: 'HDFC Bank',
  branchName: '',
  accountNumber: '1234 5678 9012',
  confirmAccountNumber: '123456789012',
  ifsc: 'hdfc0001234',
  accountType: 'SAVINGS',
  panNumber: 'abcde1234f',
}

const failingFields = (result: { success: boolean; error?: { issues: { path: PropertyKey[] }[] } }) =>
  result.success ? [] : result.error!.issues.map((issue) => issue.path.join('.'))

describe('personal details step', () => {
  it('accepts a complete form with the optional fields left blank', () => {
    expect(personalSchema.safeParse(personal).success).toBe(true)
  })

  it.each([
    'dateOfBirth',
    'gender',
    'phone',
    'addressLine1',
    'city',
    'state',
    'postalCode',
    'ecName',
    'ecRelationship',
    'ecPhone',
  ])('requires %s', (field) => {
    expect(failingFields(personalSchema.safeParse({ ...personal, [field]: '' }))).toContain(field)
  })

  it('asks for the permanent address only when it differs', () => {
    expect(failingFields(personalSchema.safeParse({ ...personal, sameAddress: false }))).toEqual(['permanentAddress'])
  })
})

describe('bank details step', () => {
  it('tidies spacing and capitals before saving', () => {
    expect(bankSchema.parse(bank)).toMatchObject({
      accountNumber: '123456789012',
      ifsc: 'HDFC0001234',
      panNumber: 'ABCDE1234F',
    })
  })

  it.each(['accountHolderName', 'bankName', 'accountNumber', 'ifsc', 'panNumber'])('requires %s', (field) => {
    expect(failingFields(bankSchema.safeParse({ ...bank, [field]: '' }))).toContain(field)
  })

  it('refuses account numbers that do not match', () => {
    expect(failingFields(bankSchema.safeParse({ ...bank, confirmAccountNumber: '999999999999' }))).toEqual([
      'confirmAccountNumber',
    ])
  })
})
