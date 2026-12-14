// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('navigation destinations', () => {
  it('maps each navigation label to its matching section', () => {
    render(<App />)

    const destinations = [
      ['About me', '#about-heading'],
      ['Experience', '#experience-heading'],
      ['Projects', '#projects-heading'],
      ['Courses & certifications', '#courses-heading'],
      ['My story', '#story-heading'],
    ]

    for (const [label, destination] of destinations) {
      expect(screen.getByRole('link', { name: label }).getAttribute('href')).toBe(destination)
    }
  })
})
