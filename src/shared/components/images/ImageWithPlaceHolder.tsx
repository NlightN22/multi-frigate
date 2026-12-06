import { Image, Center } from '@mantine/core';
import { ImgProps } from '../../../types/image';
import { IconPhotoOff } from '@tabler/icons-react';
import React from 'react';

const ImageWithPlaceHolder = (props: ImgProps) => {
    if (props.src && (typeof props.src === 'string')) return (
        <Image {...props} />
    )
    return (
        <Center
        onClick={(e) => {
            e.stopPropagation()
        }}>
            <IconPhotoOff
                onClick={(e) => {
                    e.stopPropagation()
                }}
            />
        </Center>
    )
}

export default ImageWithPlaceHolder