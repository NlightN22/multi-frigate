import { IconArrowBadgeLeft, IconArrowBadgeRight } from "@tabler/icons-react";
import { Button, ButtonProps } from "@mantine/core";
import cx from 'clsx';
import classes from './SideButton.module.css';

/**
 * @param side left or right
 */
interface SideButtonProps extends ButtonProps {
    side: 'left' | 'right',
    onClick?: () => void,
    hide?: boolean,
}

export const SideButton = ({ side, hide, className, onClick }: SideButtonProps) => {
    return (
        <Button
            radius="lg"
            className={cx(classes.root, className)}
            data-side={side}
            data-hide={hide || undefined}
            onClick={onClick}
        >
            <ul>
                <li> {side === 'left' ? <IconArrowBadgeRight /> : <IconArrowBadgeLeft />}</li>
                <li>{side === 'left' ? <IconArrowBadgeRight /> : <IconArrowBadgeLeft />}</li>
            </ul>
        </Button>

    );
};
