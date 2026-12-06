import React from 'react';
import { Image, ImageProps, useComputedColorScheme } from '@mantine/core';

interface LogoProps extends ImageProps {
    color?: string
    onClick?: React.MouseEventHandler<HTMLImageElement>
}

const Logo = ({
    color,
    onClick,
    ...imageProps
}: LogoProps) => {
    const colorScheme = useComputedColorScheme('light');
    const src = colorScheme === 'dark' ? "/logo-white.svg" : "/logo.svg"

    return (
        <Image
            style={{ cursor: "pointer" }}
            h={40}
            w="auto"
            alt='Logo'
            src={src}
            onClick={onClick}
            {...imageProps}
        />
    );
};

export default Logo;
