import {
    ActionIcon, Box, CheckIcon, CloseButton, Combobox, ComboboxItem, Flex, Group,
    MantineSpacing, Pill, PillsInput, StyleProp, Text, useCombobox
} from '@mantine/core';
import { IconTrash } from '@tabler/icons-react';
import React, { CSSProperties, useState } from 'react';
import { useTranslation } from 'react-i18next';
import CloseWithTooltip from '../buttons/CloseWithTooltip';

interface CreatableMultiSelectProps {
    id?: string
    value?: string[]
    data: ComboboxItem[]
    spaceBetween?: StyleProp<MantineSpacing>
    label?: string
    defaultValue?: string[]
    textClassName?: string
    display?: StyleProp<CSSProperties['display']>
    showClose?: boolean,
    onChange?(value: string[]): void
    onClose?(): void
    /** called when user creates a new item with typed text */
    onCreate?(query: string): void
    error?: string
    onTrashClick?(value: string): void
}

const CREATE_VALUE = '$create'

const CreatableMultiSelect: React.FC<CreatableMultiSelectProps> = ({
    value,
    data,
    spaceBetween,
    label,
    defaultValue,
    textClassName,
    display,
    showClose,
    onChange,
    onClose,
    onCreate,
    onTrashClick,
    error,
}) => {

    const { t } = useTranslation()

    const combobox = useCombobox({
        onDropdownClose: () => combobox.resetSelectedOption(),
        onDropdownOpen: () => combobox.updateSelectedOptionIndex('active'),
    })

    const [search, setSearch] = useState('')
    const [innerValue, setInnerValue] = useState<string[]>(defaultValue || [])
    const selected = value ?? innerValue

    const changeValue = (next: string[]) => {
        setInnerValue(next)
        if (onChange) onChange(next)
    }

    const handleValueSelect = (val: string) => {
        setSearch('')
        if (val === CREATE_VALUE) {
            if (onCreate) onCreate(search)
            return
        }
        changeValue(selected.includes(val) ? selected.filter(v => v !== val) : [...selected, val])
    }

    const handleValueRemove = (val: string) => changeValue(selected.filter(v => v !== val))

    const handleTrashClick = (e: React.MouseEvent, itemValue: string) => {
        e.preventDefault();
        e.stopPropagation();
        if (onTrashClick) onTrashClick(itemValue);
    }

    const labelOf = (val: string) => data.find(item => item.value === val)?.label ?? val

    const values = selected.map(item => (
        <Pill key={item} withRemoveButton onRemove={() => handleValueRemove(item)}>
            {labelOf(item)}
        </Pill>
    ))

    const normalizedSearch = search.trim().toLowerCase()
    const filtered = data.filter(item => item.label.toLowerCase().includes(normalizedSearch))
    const exactMatch = data.some(item => item.label.toLowerCase() === normalizedSearch)

    const options = filtered.map(item => (
        <Combobox.Option value={item.value} key={item.value} active={selected.includes(item.value)}>
            <Flex justify='space-between' align='center'>
                <Group gap='sm'>
                    {selected.includes(item.value) ? <CheckIcon size={12} /> : null}
                    <Text>{item.label}</Text>
                </Group>
                <ActionIcon onMouseDown={(e) => handleTrashClick(e, item.value)}>
                    <IconTrash color='#dc4e41' />
                </ActionIcon>
            </Flex>
        </Combobox.Option>
    ))

    return (
        <Box display={display} mt={spaceBetween}>
            <Flex justify='space-between'>
                <Text className={textClassName}>{label}</Text>
                {showClose ?
                    <CloseWithTooltip label={t('hide')} onClose={onClose} />
                    : null}
            </Flex>
            <Combobox store={combobox} onOptionSubmit={handleValueSelect} withinPortal>
                <Combobox.DropdownTarget>
                    <PillsInput
                        mt={spaceBetween}
                        error={error}
                        onClick={() => combobox.openDropdown()}
                        rightSection={selected.length > 0 ?
                            <CloseButton
                                size="sm"
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => changeValue([])}
                                aria-label="Clear" />
                            : <Combobox.Chevron />}
                        rightSectionPointerEvents={selected.length > 0 ? 'all' : 'none'}
                    >
                        <Pill.Group>
                            {values}
                            <Combobox.EventsTarget>
                                <PillsInput.Field
                                    value={search}
                                    onFocus={() => combobox.openDropdown()}
                                    onBlur={() => combobox.closeDropdown()}
                                    onChange={(event) => {
                                        combobox.updateSelectedOptionIndex()
                                        setSearch(event.currentTarget.value)
                                    }}
                                    onKeyDown={(event) => {
                                        if (event.key === 'Backspace' && search.length === 0 && selected.length > 0) {
                                            event.preventDefault()
                                            handleValueRemove(selected[selected.length - 1])
                                        }
                                    }}
                                />
                            </Combobox.EventsTarget>
                        </Pill.Group>
                    </PillsInput>
                </Combobox.DropdownTarget>
                <Combobox.Dropdown>
                    <Combobox.Options>
                        {options}
                        {!exactMatch && normalizedSearch.length > 0 && (
                            <Combobox.Option value={CREATE_VALUE}>
                                {`+ ${t('create') + ' ' + search.trim()}`}
                            </Combobox.Option>
                        )}
                        {options.length === 0 && normalizedSearch.length === 0 && (
                            <Combobox.Empty>{'—'}</Combobox.Empty>
                        )}
                    </Combobox.Options>
                </Combobox.Dropdown>
            </Combobox>
        </Box>
    );
};

export default CreatableMultiSelect;
