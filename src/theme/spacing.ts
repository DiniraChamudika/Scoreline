/**
 * Consistent spacing scale, border radii, and minimum touch target sizes.
 */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 9999,
} as const;

/** Minimum accessible touch target size (48dp / >= 44pt). */
export const TOUCH_TARGET_SIZE = 48;

