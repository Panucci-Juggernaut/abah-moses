"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useLayoutEffect, useSyncExternalStore } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  applyThemePreference,
  readThemePreference,
  setThemePreference,
  subscribeThemePreference,
  type ThemePreference,
} from "@/lib/theme";

const options = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const;

export default function ThemeToggle() {
  // Server and hydration render "system"; the saved choice is read right after.
  const current = useSyncExternalStore(
    subscribeThemePreference,
    readThemePreference,
    () => "system" as const,
  );

  // Dev Strict Mode remount clears the attribute the inline script set on
  // <html>; re-apply it before paint. No-op in production.
  useLayoutEffect(() => applyThemePreference(readThemePreference()), []);

  return (
    <ToggleGroup
      aria-label="Color theme"
      variant="outline"
      size="sm"
      spacing={0}
      value={[current]}
      // Clicking the active item empties the group; keep the current choice.
      onValueChange={(v) => v[0] && setThemePreference(v[0] as ThemePreference)}
    >
      {options.map(({ value, label, icon: Icon }) => (
        <ToggleGroupItem key={value} value={value} aria-label={label} title={label}>
          <Icon />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
