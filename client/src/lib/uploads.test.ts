import { describe, expect, it } from 'vitest'
import { MAX_UPLOAD_BYTES, uploadSizeError } from './uploads'

const fileOfSize = (bytes: number, name = 'scan.pdf') => new File([new Uint8Array(bytes)], name)

describe('uploadSizeError', () => {
  it('allows files up to exactly 1 MB', () => {
    expect(MAX_UPLOAD_BYTES).toBe(1024 * 1024)
    expect(uploadSizeError(fileOfSize(10))).toBeNull()
    expect(uploadSizeError(fileOfSize(MAX_UPLOAD_BYTES))).toBeNull()
  })

  it('rejects anything larger, naming the file and its size', () => {
    expect(uploadSizeError(fileOfSize(MAX_UPLOAD_BYTES + 1, 'big.png'))).toBe(
      '"big.png" is 1.0 MB. Files must be 1 MB or smaller.',
    )
    expect(uploadSizeError(fileOfSize(3.4 * 1024 * 1024, 'photo.jpg'))).toBe(
      '"photo.jpg" is 3.4 MB. Files must be 1 MB or smaller.',
    )
  })
})
