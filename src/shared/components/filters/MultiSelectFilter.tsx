import { Box, Flex, MultiSelect, MultiSelectProps, ComboboxItem, MantineSpacing, StyleProp, Text } from '@mantine/core';
import { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import CloseWithTooltip from '../buttons/CloseWithTooltip';

interface MultiSelectFilterProps extends MultiSelectProps {
    id?: string
    data: ComboboxItem[]
    spaceBetween?: StyleProp<MantineSpacing>
    label?: string
    defaultValue?: string[]
    textClassName?: string
    selectProps?: MultiSelectProps,
    display?: StyleProp<CSSProperties['display']>
    showClose?: boolean,
    changedState?(value: string[], id?: string): void
    onClose?(): void
}

const MultiSelectFilter = ({
    id, data, spaceBetween,
    label, defaultValue, textClassName,
    selectProps, display, showClose, changedState, onClose
}: MultiSelectFilterProps) => {
    const { t } = useTranslation()

    const handleOnChange = (value: string[]) => {
        if (changedState) {
            changedState(value, id)
        }
    }

    return (
        <Box display={display} mt={spaceBetween}>
            <Flex justify='space-between'>
                <Text className={textClassName}>{label}</Text>
                {showClose ?
                    <CloseWithTooltip label={t('hide')} onClose={onClose} />
                    : null}
            </Flex>
            <MultiSelect
                mt={spaceBetween}
                data={data}
                defaultValue={defaultValue}
                onChange={handleOnChange}
                searchable
                clearable
                {...selectProps}
            />
        </Box>
    )
};

export default MultiSelectFilter;