import { describe, expect, it } from 'vitest'
import { api } from '@/shared/api/client'
import { employeePhotoSrc } from './employeePhoto'

describe('employeePhotoSrc', () => {
  it('is null when there is no employee or no photo', () => {
    expect(employeePhotoSrc(null, 'emp-1/photo/a.png')).toBeNull()
    expect(employeePhotoSrc('emp-1', null)).toBeNull()
    expect(employeePhotoSrc(undefined, undefined)).toBeNull()
  })

  it("points at the API's photo redirect, versioned by the stored key", () => {
    expect(employeePhotoSrc('emp-1', 'emp-1/photo/a b.png')).toBe(
      `${api.defaults.baseURL}/employees/emp-1/photo?v=emp-1%2Fphoto%2Fa%20b.png`,
    )
  })

  it('changes when the photo changes, so browsers never show a cached old one', () => {
    expect(employeePhotoSrc('emp-1', 'emp-1/photo/old.png')).not.toBe(employeePhotoSrc('emp-1', 'emp-1/photo/new.png'))
  })
})
