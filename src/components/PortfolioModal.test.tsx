import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import type { PortfolioItem } from '../types/content'
import PortfolioModal from './PortfolioModal'

const item: PortfolioItem = {
  id: 'test-item',
  title: 'PLACEHOLDER: Judul',
  category: 'Karakter',
  summary: 'PLACEHOLDER: ringkasan',
  details: 'PLACEHOLDER: detail',
  variant: 'idle',
  image: '/assets/portfolio/karakter-ksatria.png',
  tags: ['PLACEHOLDER: tag'],
}

describe('PortfolioModal', () => {
  it('focuses the close button and closes on Escape', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()

    render(<PortfolioModal item={item} onClose={onClose} />)

    expect(
      screen.getByRole('button', { name: /tutup detail karya/i }),
    ).toHaveFocus()
    expect(screen.getByRole('img', { name: /PLACEHOLDER: Judul/i })).toBeInTheDocument()

    await user.keyboard('{Escape}')

    expect(onClose).toHaveBeenCalledOnce()
  })
})
