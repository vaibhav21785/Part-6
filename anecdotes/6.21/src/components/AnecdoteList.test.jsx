import { render, screen } from '@testing-library/react'
import { describe, test, expect } from 'vitest'

import AnecdoteList from './AnecdoteList'
import useAnecdoteStore from '../store'

describe('AnecdoteList', () => {

  test('anecdotes are sorted by votes', () => {

    useAnecdoteStore.setState({
      anecdotes: [
        {
          id: 1,
          content: 'least votes',
          votes: 1
        },
        {
          id: 2,
          content: 'most votes',
          votes: 10
        },
        {
          id: 3,
          content: 'medium votes',
          votes: 5
        }
      ]
    })

    render(
      <AnecdoteList filter="" />
    )

    const anecdoteTexts =
      screen.getAllByText(/has \d+ votes/i)

    expect(
      anecdoteTexts[0]
        .previousSibling.textContent
    ).toContain('most votes')

    expect(
      anecdoteTexts[1]
        .previousSibling.textContent
    ).toContain('medium votes')

    expect(
      anecdoteTexts[2]
        .previousSibling.textContent
    ).toContain('least votes')
  })
})