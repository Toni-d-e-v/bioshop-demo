"use client";

import { IconStar } from "./icons";

export const Rating = ({
  value,
  count,
  size = 14,
}: {
  value: number;
  count?: number;
  size?: number;
}) => {
  return (
    <div className="flex items-center gap-1.5 text-accent-dark">
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => (
          <IconStar
            key={i}
            filled={i < Math.round(value)}
            width={size}
            height={size}
          />
        ))}
      </div>
      {count !== undefined && (
        <span className="text-xs text-muted">({count})</span>
      )}
    </div>
  );
};
