import { Group, GroupProps } from '@mantine/core';
import React from 'react';
import classes from './AccordionControlButton.module.css';

interface AccordionControlButtonProps extends Omit<GroupProps, 'onClick'> {
    children?: React.ReactNode,
    onClick?: (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => void
}

const AccordionControlButton = ({
    children,
    onClick,
    ...rest
} : AccordionControlButtonProps) => {
    const handleClick = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        event.stopPropagation()
        if (onClick) onClick(event)
    }
    return (
        <Group
        onClick={handleClick}
        className={classes.button} {...rest}>  
            {children}
        </Group>
    );
};

export default AccordionControlButton;