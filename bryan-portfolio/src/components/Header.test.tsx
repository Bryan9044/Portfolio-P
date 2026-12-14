// @vitest-environment jsdom
import { render, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Header from './Header'

describe('Header links', () => {
  it('keeps the contact and CV actions available with their expected destinations', () => {
    const { container } = render(<Header />)
    const header = within(container)

    expect(header.getByRole('link', { name: 'Contact me' }).getAttribute('href'))
      .toBe('mailto:bryanlondo200415@gmail.com')

    const cvLink = header.getByRole('link', { name: 'View CV' })
    expect(cvLink.getAttribute('href')).toContain('Bryan_Londono_CV')
    expect(cvLink.getAttribute('target')).toBe('_blank')
    expect(cvLink.getAttribute('rel')).toBe('noopener noreferrer')
  })

  it('opens social profiles in new tabs with safe relationship attributes', () => {
    const { container } = render(<Header />)
    const header = within(container)

    const profiles = [
      ['LinkedIn (opens in a new tab)', 'https://www.linkedin.com/in/bryan-londo%C3%B1o-marchena-ba779525b/'],
      ['GitHub (opens in a new tab)', 'https://github.com/Bryan9044'],
    ]

    for (const [name, destination] of profiles) {
      const link = header.getByRole('link', { name })
      expect(link.getAttribute('href')).toBe(destination)
      expect(link.getAttribute('target')).toBe('_blank')
      expect(link.getAttribute('rel')).toBe('noopener noreferrer')
    }
  })
})
