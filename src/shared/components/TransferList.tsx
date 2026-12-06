import { ActionIcon, Checkbox, Flex, MantineStyleProps, Paper, ScrollArea, Stack, Text, TextInput } from '@mantine/core';
import { IconChevronLeft, IconChevronRight, IconChevronsLeft, IconChevronsRight } from '@tabler/icons-react';
import { useState } from 'react';

export interface TransferListItem {
    value: string
    label: string
}

export type TransferListData = [TransferListItem[], TransferListItem[]]

interface TransferListProps extends MantineStyleProps {
    value: TransferListData
    onChange: (value: TransferListData) => void
    titles?: [string, string]
    searchPlaceholder?: string
    nothingFound?: string
    listHeight?: number
}

interface ListPanelProps {
    title?: string
    items: TransferListItem[]
    selected: string[]
    searchPlaceholder?: string
    nothingFound?: string
    height: number
    onToggle: (value: string) => void
    search: string
    onSearch: (value: string) => void
}

const filterItems = (items: TransferListItem[], query: string) => {
    const q = query.trim().toLowerCase()
    return q ? items.filter(item => item.label.toLowerCase().includes(q)) : items
}

const ListPanel = ({ title, items, selected, searchPlaceholder, nothingFound, height, onToggle, search, onSearch }: ListPanelProps) => {
    const visible = filterItems(items, search)
    return (
        <Stack gap='xs' style={{ flex: 1, minWidth: 0 }}>
            {title ? <Text fw={500}>{title}</Text> : null}
            <TextInput
                placeholder={searchPlaceholder}
                value={search}
                onChange={(event) => onSearch(event.currentTarget.value)}
            />
            <Paper withBorder p='xs'>
                <ScrollArea h={height}>
                    {visible.length === 0 ?
                        <Text c='dimmed' ta='center' mt='md'>{nothingFound}</Text>
                        :
                        <Stack gap='xs'>
                            {visible.map(item => (
                                <Checkbox
                                    key={item.value}
                                    label={item.label}
                                    checked={selected.includes(item.value)}
                                    onChange={() => onToggle(item.value)}
                                />
                            ))}
                        </Stack>
                    }
                </ScrollArea>
            </Paper>
        </Stack>
    )
}

/**
 * Two lists, items are moved between them: selected ones or all that match the search.
 * Replacement of Mantine 6 TransferList that was removed in Mantine 7.
 */
const TransferList = ({
    value,
    onChange,
    titles,
    searchPlaceholder,
    nothingFound,
    listHeight = 200,
    ...styleProps
}: TransferListProps) => {
    const [left, right] = value
    const [selected, setSelected] = useState<[string[], string[]]>([[], []])
    const [search, setSearch] = useState<[string, string]>(['', ''])

    const toggle = (side: 0 | 1) => (itemValue: string) => {
        setSelected(prev => {
            const next: [string[], string[]] = [prev[0], prev[1]]
            next[side] = prev[side].includes(itemValue) ? prev[side].filter(v => v !== itemValue) : [...prev[side], itemValue]
            return next
        })
    }

    const move = (from: 0 | 1, all: boolean) => {
        const source = value[from]
        const moving = all
            ? filterItems(source, search[from])
            : source.filter(item => selected[from].includes(item.value))
        if (moving.length === 0) return
        const movingValues = moving.map(item => item.value)
        const rest = source.filter(item => !movingValues.includes(item.value))
        const target = [...value[from === 0 ? 1 : 0], ...moving]
        onChange(from === 0 ? [rest, target] : [target, rest])
        setSelected(prev => {
            const next: [string[], string[]] = [prev[0], prev[1]]
            next[from] = prev[from].filter(v => !movingValues.includes(v))
            return next
        })
    }

    return (
        <Flex
            direction={{ base: 'column', sm: 'row' }}
            gap='md'
            align={{ base: 'stretch', sm: 'center' }}
            {...styleProps}
        >
            <ListPanel
                title={titles?.[0]} items={left} selected={selected[0]} height={listHeight}
                searchPlaceholder={searchPlaceholder} nothingFound={nothingFound}
                onToggle={toggle(0)} search={search[0]}
                onSearch={(v) => setSearch([v, search[1]])}
            />
            <Flex direction={{ base: 'row', sm: 'column' }} gap='xs' justify='center'>
                <ActionIcon variant='default' aria-label='move all right' onClick={() => move(0, true)}><IconChevronsRight /></ActionIcon>
                <ActionIcon variant='default' aria-label='move selected right' onClick={() => move(0, false)}><IconChevronRight /></ActionIcon>
                <ActionIcon variant='default' aria-label='move selected left' onClick={() => move(1, false)}><IconChevronLeft /></ActionIcon>
                <ActionIcon variant='default' aria-label='move all left' onClick={() => move(1, true)}><IconChevronsLeft /></ActionIcon>
            </Flex>
            <ListPanel
                title={titles?.[1]} items={right} selected={selected[1]} height={listHeight}
                searchPlaceholder={searchPlaceholder} nothingFound={nothingFound}
                onToggle={toggle(1)} search={search[1]}
                onSearch={(v) => setSearch([search[0], v])}
            />
        </Flex>
    )
}

export default TransferList;
