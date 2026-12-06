import { MantineProvider } from '@mantine/core';
import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import TransferList, { TransferListData } from './TransferList';

const initial: TransferListData = [
    [{ value: '1', label: 'Camera 1' }, { value: '2', label: 'Camera 2' }, { value: '3', label: 'Other' }],
    [{ value: '4', label: 'Camera 4' }],
]

let lastValue: TransferListData = initial

const Wrapper = () => {
    const [value, setValue] = useState<TransferListData>(initial)
    return (
        <MantineProvider>
            <TransferList
                value={value}
                onChange={(v) => { lastValue = v; setValue(v) }}
                titles={['Not allowed', 'Allowed']}
                searchPlaceholder='Search'
                nothingFound='Nothing here'
            />
        </MantineProvider>
    )
}

describe('TransferList', () => {
    it('renders both lists with titles', () => {
        render(<Wrapper />)
        expect(screen.getByText('Not allowed')).toBeInTheDocument()
        expect(screen.getByText('Allowed')).toBeInTheDocument()
        expect(screen.getByText('Camera 1')).toBeInTheDocument()
        expect(screen.getByText('Camera 4')).toBeInTheDocument()
    })

    it('moves selected item to the other list', () => {
        render(<Wrapper />)
        fireEvent.click(screen.getByLabelText('Camera 1'))
        fireEvent.click(screen.getByLabelText('move selected right'))
        expect(lastValue[0].map(i => i.value)).toEqual(['2', '3'])
        expect(lastValue[1].map(i => i.value)).toEqual(['4', '1'])
    })

    it('moves all items matching the search', () => {
        render(<Wrapper />)
        fireEvent.change(screen.getAllByPlaceholderText('Search')[0], { target: { value: 'camera' } })
        fireEvent.click(screen.getByLabelText('move all right'))
        expect(lastValue[0].map(i => i.value)).toEqual(['3'])
        expect(lastValue[1].map(i => i.value)).toEqual(['4', '1', '2'])
    })
})
