"use client";

import { useTenant } from "./TenantProvider";
import { IconLeaf, IconEarth, IconShield } from "./icons";

const iconMap = {
  leaf: IconLeaf,
  earth: IconEarth,
  shield: IconShield,
} as const;

export const BadgeStrip = () => {
  const { content } = useTenant();
  return (
    <div className="bg-cream-2 border-y border-line">
      <div className="mx-auto max-w-7xl px-6 py-7 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-10 text-center sm:text-left">
        {content.badgeStrip.map((b) => {
          const Icon = iconMap[b.icon];
          return (
            <div key={b.label} className="flex items-center justify-center sm:justify-start gap-3">
              <span className="grid place-items-center w-10 h-10 rounded-full bg-primary text-accent shrink-0">
                <Icon className="w-5 h-5" />
              </span>
              <span className="font-medium text-primary text-[15px]">{b.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
