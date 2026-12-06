import { PasswordInput, PasswordInputProps, TextInput, TextInputProps } from '@mantine/core';
import { useEffect, useState } from 'react';
import classes from './FloatingLabelInput.module.css';

interface FloatingLabelInputProps extends TextInputProps {
    value?: string
    encrypted?: boolean
    onChangeValue?: (key: string, value: string) => void
}

export const FloatingLabelInput: React.FC<FloatingLabelInputProps> = ({
    value: propVal,
    onChangeValue,
    encrypted,
    ...rest
}) => {
    const [focused, setFocused] = useState(false);
    const [value, setValue] = useState(propVal || '');
    const floating = value?.trim().length !== 0 || focused || undefined;

    useEffect(() => {
        setValue(propVal || '')
    }, [propVal]);

    const handleFocused = (event: React.FocusEvent<HTMLInputElement>) => {
        setFocused(true)
        event.target.select()
    }

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setValue(event.currentTarget.value);
        if (onChangeValue && rest.name) {
            onChangeValue(rest.name, event.currentTarget.value);
        }
    }
    if (encrypted) {
        return (
            <PasswordInput 
            value={value}
            classNames={classes as Record<string, string>}
            onChange={handleChange}
            onFocus={handleFocused}
            onBlur={() => setFocused(false)}
            mt='2rem'
            autoComplete="nope"
            data-floating={floating}
            labelProps={{ 'data-floating': floating }}
            {...(rest as unknown as PasswordInputProps)}
            />
        )
    }

    return (
        <TextInput
            value={value}
            classNames={classes}
            onChange={handleChange}
            onFocus={handleFocused}
            onBlur={() => setFocused(false)}
            mt='2rem'
            autoComplete="nope"
            data-floating={floating}
            labelProps={{ 'data-floating': floating }}
            {...rest}
        />
    );
}