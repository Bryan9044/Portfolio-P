// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ProjectCard from './ProjectCard'

const baseProps = {
  title: 'Sample project',
  image: '/sample-project.png',
  description: 'A project description.',
  outcome: 'A useful project outcome.',
  highlights: ['React', 'Testing'],
}

describe('ProjectCard', () => {
  it('shows project details and a secure source link when a repository is provided', () => {
    render(<ProjectCard {...baseProps} githubUrl="https://github.com/example/sample" />)

    expect(screen.getByRole('heading', { name: 'Sample project' })).toBeTruthy()
    expect(screen.getByRole('img', { name: 'Sample project project preview' })).toBeTruthy()
    expect(screen.getByText('A project description.')).toBeTruthy()
    expect(screen.getByText('A useful project outcome.')).toBeTruthy()

    const highlights = screen.getByRole('list', { name: 'Sample project highlights' })
    expect(within(highlights).getByText('React')).toBeTruthy()
    expect(within(highlights).getByText('Testing')).toBeTruthy()

    const sourceLink = screen.getByRole('link', { name: /view source code/i })
    expect(sourceLink.getAttribute('href')).toBe('https://github.com/example/sample')
    expect(sourceLink.getAttribute('target')).toBe('_blank')
    expect(sourceLink.getAttribute('rel')).toBe('noopener noreferrer')
  })

  it('omits the source link when no repository URL is provided', () => {
    const { container } = render(<ProjectCard {...baseProps} />)

    expect(within(container).queryByRole('link', { name: /view source code/i })).toBeNull()
  })
})
