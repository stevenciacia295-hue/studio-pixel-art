import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App routes', () => {
  it('renders the home page', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /aset pixel art untuk ide game indie anda/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getAllByRole('link', { name: /pesan aset khusus/i }).length,
    ).toBeGreaterThan(0)
  })
})
