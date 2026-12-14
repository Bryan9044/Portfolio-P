// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('main navigation', () => {
  it('links each navigation item to an existing page section', () => {
    render(<App />)

    const navigation = screen.getByRole('navigation', { name: 'Main navigation' })
    const links = within(navigation).getAllByRole('link')

    expect(links).toHaveLength(5)
    for (const link of links) {
      const targetId = link.getAttribute('href')?.slice(1)
      expect(targetId).toBeTruthy()
      expect(document.getElementById(targetId!)).not.toBeNull()
    }
  })
})
