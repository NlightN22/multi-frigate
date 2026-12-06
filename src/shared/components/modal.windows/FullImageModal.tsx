import { Carousel } from '@mantine/carousel';
import { Modal } from '@mantine/core';
import type { EmblaCarouselType } from 'embla-carousel';
import { useMediaQuery } from '@mantine/hooks';
import React, { useContext, useEffect, useState } from 'react';
import CardCarousel from '../CardCarousel';
import { Context } from '../../..';
import { observer } from 'mobx-react-lite';
import { v4 as uuidv4 } from 'uuid'
import { dimensions } from '../../dimensions/dimensions';
import classes from './FullImageModal.module.css';

interface FullImageModalProps {
    images?: string[]
    opened?: boolean
    open?(): void
    close?(): void
}

const FullImageModal = ({ images, opened, open, close }: FullImageModalProps) => {
    const { modalStore } = useContext(Context)
    const { isFullImageOpened, fullImageData, closeFullImage } = modalStore

    const TRANSITION_DURATION = 100
    const [embla, setEmbla] = useState<EmblaCarouselType | null>(null)
    // embla measures slides while modal is still animating, so re-init it when the animation is over
    useEffect(() => {
        if (!embla) return
        const timeoutId = setTimeout(() => embla.reInit(), TRANSITION_DURATION)
        return () => clearTimeout(timeoutId)
    }, [embla])

    const isMobile = useMediaQuery(dimensions.mobileSize)

    const handleClose = () => {
        closeFullImage()
    }

    const slides = fullImageData.length > 0
        ?
        fullImageData.map((image) => (
            <CardCarousel
                key={uuidv4()}
                image={image}
                ratio={1}
                height="100%"
            />))
        :
        <CardCarousel
            key={uuidv4()}
            image=''
            ratio={1}
            height="100%" />
            
    return (
        <Modal
            size="55%"
            opened={isFullImageOpened}
            onClose={handleClose}
            withCloseButton={true}
            centered
            fullScreen={isMobile}
            className={classes.modal}
            transitionProps={{ duration: TRANSITION_DURATION }}
        >
            <Carousel
                getEmblaApi={setEmbla}
                withIndicators
                emblaOptions={{ loop: true }}
                classNames={{
                    root: classes.carousel,
                    controls: classes.carouselControls,
                    indicator: classes.carouselIndicator,
                }}
            >
                {slides}
            </Carousel>

        </Modal>

    );
}

export default observer(FullImageModal)