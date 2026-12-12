import { Monitor, Moon, Sun } from "lucide-react";

import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import type { MessageKey } from "~/lib/i18n";
import { isTheme, themes, type Theme } from "~/lib/theme";
import { useTranslate } from "~/lib/use-i18n";
import { useTheme } from "~/lib/use-theme";

const icons: Record<Theme, typeof Sun> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

const labels: Record<Theme, MessageKey> = {
  light: "theme.light",
  dark: "theme.dark",
  system: "theme.system",
};

export function ModeToggle() {
  const t = useTranslate();
  const { theme, setTheme } = useTheme();
  const Icon = icons[theme];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon-sm" className="rounded-full" />
        }
        aria-label={t("theme.label")}
        title={t("theme.label")}
        className="text-muted-foreground hover:text-foreground"
      >
        <Icon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-36 rounded-xl">
        <DropdownMenuRadioGroup
          value={theme}
          onValueChange={(value) => {
            if (isTheme(value)) setTheme(value);
          }}
        >
          {themes.map((value) => (
            <DropdownMenuRadioItem key={value} value={value} closeOnClick>
              {t(labels[value])}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
