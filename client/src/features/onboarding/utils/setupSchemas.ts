import { IFSC_PATTERN } from '@/features/employees/api/bankDetails'
import { z } from 'zod'

export interface PersonalInfo {
  dateOfBirth: string | null
  gender: string | null
  bloodGroup: string | null
  personalEmail: string | null
  phone: string | null
  panNumber: string | null
  addressLine1: string | null
  city: string | null
  state: string | null
  postalCode: string | null
  permanentAddress: string | null
}

export const STATES = [
  'Andaman and Nicobar Islands',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Lakshadweep',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
]

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

export const RELATIONSHIPS = ['Father', 'Mother', 'Spouse', 'Sibling', 'Friend', 'Other']

export const GENDERS = ['Male', 'Female', 'Other'] as const

export const digits = (value: string) => value.replace(/\D/g, '')

/** "+91 98765 43210" and "98765 43210" both come back as the ten digits. */
export const mobileDigits = (value: string | null | undefined) => digits(value ?? '').slice(-10)

export const personalSchema = z
  .object({
    dateOfBirth: z.string().min(1, 'Date of birth is required'),
    gender: z.enum(GENDERS, { message: 'Choose a gender' }),
    bloodGroup: z.string().optional(),
    phone: z.string().refine((value) => digits(value).length === 10, 'Enter a 10-digit mobile number'),
    personalEmail: z.string().trim().email('Enter a valid email').or(z.literal('')),
    addressLine1: z.string().trim().min(1, 'Address is required'),
    city: z.string().trim().min(1, 'City is required'),
    state: z.string().min(1, 'State is required'),
    postalCode: z.string().regex(/^\d{6}$/, 'Enter a 6-digit PIN code'),
    sameAddress: z.boolean(),
    permanentAddress: z.string().trim().optional(),
    ecName: z.string().trim().min(1, 'Name is required'),
    ecRelationship: z.string().min(1, 'Relationship is required'),
    ecPhone: z.string().refine((value) => digits(value).length >= 7, 'Enter a valid phone number'),
  })
  .refine((values) => values.sameAddress || Boolean(values.permanentAddress), {
    message: 'Enter the permanent address',
    path: ['permanentAddress'],
  })

export type PersonalForm = z.infer<typeof personalSchema>

export const bankSchema = z
  .object({
    accountHolderName: z.string().trim().min(1, 'Account holder name is required'),
    bankName: z.string().trim().min(1, 'Bank name is required'),
    branchName: z.string().trim().optional(),
    accountNumber: z
      .string()
      .transform((value) => value.replace(/[\s-]/g, ''))
      .pipe(z.string().regex(/^\d{9,18}$/, 'Account number must be 9 to 18 digits')),
    confirmAccountNumber: z.string().transform((value) => value.replace(/[\s-]/g, '')),
    ifsc: z
      .string()
      .transform((value) => value.replace(/\s/g, '').toUpperCase())
      .pipe(z.string().regex(IFSC_PATTERN, 'IFSC must look like HDFC0001234')),
    accountType: z.enum(['SAVINGS', 'CURRENT']),
    panNumber: z
      .string()
      .transform((value) => value.replace(/\s/g, '').toUpperCase())
      .pipe(z.string().regex(/^[A-Z]{5}\d{4}[A-Z]$/, 'PAN must look like ABCDE1234F')),
  })
  .refine((values) => values.accountNumber === values.confirmAccountNumber, {
    message: 'Account numbers do not match',
    path: ['confirmAccountNumber'],
  })

export type BankFormInput = z.input<typeof bankSchema>

export type BankFormValues = z.output<typeof bankSchema>
