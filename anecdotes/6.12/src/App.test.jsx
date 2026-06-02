import { render, screen } from '@testing-library/react'
import { describe, test, expect, vi } from 'vitest'

import App from './App'

// mock backend response
const anecdotes = [
  {
    content: 'first anecdote',
    votes: 0,
    id: 1
  },
  {
    content: 'second anecdote',
    votes: 0,
    id: 2
  }
]

describe('App', () => {

  test('renders anecdotes from backend', async () => {

    // mock fetch
    vi.spyOn(window, 'fetch').mockResolvedValue({
      json: async () => anecdotes
    })

    render(<App />)

    // wait for anecdotes
    const firstAnecdote =
      await screen.findByText(
        'first anecdote'
      )

    const secondAnecdote =
      await screen.findByText(
        'second anecdote'
      )

    expect(firstAnecdote).toBeDefined()

    expect(secondAnecdote).toBeDefined()
  })
})