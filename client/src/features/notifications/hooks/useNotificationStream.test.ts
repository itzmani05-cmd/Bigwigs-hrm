import { describe, expect, it } from 'vitest'
import { titleForPath } from '@/shared/hooks/useDocumentTitle'
import { isViewingLink } from './useNotificationStream'

describe('isViewingLink', () => {
  it('matches the company chat page', () => {
    expect(isViewingLink('/chat', { pathname: '/chat', search: '' })).toBe(true)
  })

  it('matches a project chat tab only when that tab is open', () => {
    const link = '/projects/p1?tab=chat'
    expect(isViewingLink(link, { pathname: '/projects/p1', search: '?tab=chat' })).toBe(true)
    expect(isViewingLink(link, { pathname: '/projects/p1', search: '?tab=tasks' })).toBe(false)
    expect(isViewingLink(link, { pathname: '/projects/p2', search: '?tab=chat' })).toBe(false)
  })

  it('is false for other pages and missing or external links', () => {
    expect(isViewingLink('/chat', { pathname: '/dashboard', search: '' })).toBe(false)
    expect(isViewingLink(null, { pathname: '/chat', search: '' })).toBe(false)
    expect(isViewingLink('https://example.com/chat', { pathname: '/chat', search: '' })).toBe(false)
  })
})

describe('titleForPath unread prefix', () => {
  it('adds the unread count and caps it at 99+', () => {
    expect(titleForPath('/dashboard', 3)).toBe('(3) Dashboard | Bigwigs WorkOS')
    expect(titleForPath('/dashboard', 250)).toBe('(99+) Dashboard | Bigwigs WorkOS')
  })

  it('leaves the title alone with nothing unread', () => {
    expect(titleForPath('/dashboard', 0)).toBe('Dashboard | Bigwigs WorkOS')
  })
})
