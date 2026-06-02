import { render, screen, fireEvent }
from '@testing-library/react'

import { describe, test, expect, vi }
from 'vitest'

import AnecdoteList from './AnecdoteList'

import useAnecdoteStore
from '../store'

describe('Voting anecdotes', () => {

  test('voting increases votes', async () => {

    useAnecdoteStore.setState({
      anecdotes: [
        {
          id: 1,
          content: 'React is easy',
          votes: 0
        }
      ]
    })

    render(
      <AnecdoteList filter="" />
    )

    // vote button
    const button =
      screen.getByText('vote')

    // mock fetch to return the updated anecdote
    const updated = { id: 1, content: 'React is easy', votes: 1 }
    vi.stubGlobal('fetch', vi.fn(() =>
      Promise.resolve({ json: () => Promise.resolve(updated) })
    ))

    // click vote
    fireEvent.click(button)

    // updated text (use regex to tolerate text node splits)
    const votesText =
      await screen.findByText(/has\s*1\s*votes/i)

    expect(votesText).toBeDefined()

    vi.unstubAllGlobals()
  })
})