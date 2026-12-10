import { cn } from '@/lib/utils/utils';

export type CornerPosition =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'
  | 'center-top'
  | 'center-bottom';

const POSITION_CLASSES: Record<CornerPosition, string> = {
  'top-left': 'top-2 left-2',
  'top-right': 'top-2 right-7',
  'bottom-left': 'bottom-7 left-2',
  'bottom-right': 'bottom-7 right-7',
  'center-top': 'top-2 left-1/2 -translate-x-1/2',
  'center-bottom': 'bottom-7 left-1/2 -translate-x-1/2',
};

/**
 * Signature decorative "+" corner marks for branding.
 * Rendered as absolutely-positioned elements inside a `relative` parent.
 */
export function DecorativeCorners({
  positions,
  className,
}: {
  positions: CornerPosition[];
  className?: string;
}) {
  return (
    <>
      {positions.map((position) => (
        <span
          key={position}
          aria-hidden="true"
          role="presentation"
          className={cn('bv-corner', POSITION_CLASSES[position], className)}
        />
      ))}
    </>
  );
}
