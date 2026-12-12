// @vitest-environment jsdom
import { StrictMode } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'

import { Route } from '@/routes/index'

afterEach(() => {
	cleanup()
	localStorage.clear()
})

test('restores a saved sheet in Strict Mode and autosaves edits', async () => {
	localStorage.setItem('char-sheet:v1', JSON.stringify({ characterName: 'Rowan' }))
	const CharacterSheet = Route.options.component!
	await CharacterSheet.preload?.()
	render(<StrictMode><CharacterSheet /></StrictMode>)

	const name = await screen.findByLabelText('Character Name')
	expect(name).toHaveProperty('value', 'Rowan')
	fireEvent.change(name, { target: { value: 'Holly' } })
	expect(JSON.parse(localStorage.getItem('char-sheet:v1')!)).toMatchObject({
		characterName: 'Holly',
	})
})
