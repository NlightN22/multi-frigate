import { Box, Flex, Indicator, Text } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import dayjs from 'dayjs';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';

interface DateRangeSelectFilterProps {
    onChange?(value: [Date | null, Date | null]): void
    value?: [Date | null, Date | null]
}

const DateRangeSelectFilter: FC<DateRangeSelectFilterProps> = ({
    onChange,
    value,
}: DateRangeSelectFilterProps) => {
    const { t } = useTranslation()

    // Mantine dates 8+ works with 'YYYY-MM-DD' strings, component API stays with Date objects
    const toDate = (date: string | null): Date | null => date ? dayjs(date).toDate() : null
    const toString = (date: Date | null): string | null => date ? dayjs(date).format('YYYY-MM-DD') : null

    const handlePick = (value: [string | null, string | null]) => {
        if (onChange) onChange([toDate(value[0]), toDate(value[1])])
    }

    return (
        <Box>
            <Flex
                mt='1rem'
                justify='space-between'>
                <Text>{t('selectRange')}</Text>
            </Flex>
            <DatePickerInput
                w='100%'
                mt='1rem'
                clearable
                allowSingleDateInRange
                valueFormat="YYYY-MM-DD"
                type="range"
                mx="auto"
                maw={400}
                value={value ? [toString(value[0]), toString(value[1])] : undefined}
                onChange={handlePick}
                renderDay={(date) => {
                    const day = dayjs(date).date();
                    const now = new Date().getDate()
                    return (
                      <Indicator size={6} color="red" offset={-5} disabled={day !== now}>
                        <div>{day}</div>
                      </Indicator>
                    );
                  }}
            />
        </Box>
    );
};



export default DateRangeSelectFilter;