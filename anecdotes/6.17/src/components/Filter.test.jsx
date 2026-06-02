import { render, screen } from '@testing-library/react'
import { describe, test, expect } from 'vitest'

import AnecdoteList from './AnecdoteList'
import useAnecdoteStore from '../store'

describe('Filtering anecdotes', () => {

  test('shows only filtered anecdotes', () => {

    useAnecdoteStore.setState({
      anecdotes: [
        {
          id: 1,
          content: 'React is easy',
          votes: 5
        },
        {
          id: 2,
          content: 'Redux is difficult',
          votes: 3
        },
        {
          id: 3,
          content: 'React hooks are useful',
          votes: 8
        }
      ]
    })

    render(
      <AnecdoteList filter="react" />
    )

    // should exist
    expect(
      screen.getByText('React is easy')
    ).toBeDefined()

    expect(
      screen.getByText(
        'React hooks are useful'
      )
    ).toBeDefined()

    // should NOT exist
    expect(
      screen.queryByText(
        'Redux is difficult'
      )
    ).toBeNull()
  })
})