import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Portfolio from './Portfolio'

describe('Portfolio', () => {
  it('filters items by category', async () => {
    const user = userEvent.setup()

    render(<Portfolio />)

    const filter = screen.getByRole('button', { name: 'Karakter' })
    await user.click(filter)

    expect(filter).toHaveAttribute('aria-pressed', 'true')
    expect(screen.queryByText(/Adegan dungeon/i)).not.toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /Karakter ksatria/i }),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('img', { name: /Karakter/i })).toHaveLength(3)
  })
})
