import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import PlaceholderArt from './PlaceholderArt'

describe('PlaceholderArt', () => {
  it('shows the replacement label', () => {
    render(<PlaceholderArt />)

    expect(
      screen.getByText(/PLACEHOLDER, ganti dengan karya asli/i),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: /contoh sprite pixel art placeholder/i }),
    ).toBeInTheDocument()
  })
})
