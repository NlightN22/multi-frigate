import type { ComponentPropsWithoutRef } from 'react'
import type { ImageProps } from '@mantine/core'

/** Mantine Image props plus native img attributes (onClick, alt, etc.) */
export type ImgProps = ImageProps & Omit<ComponentPropsWithoutRef<'img'>, keyof ImageProps>
