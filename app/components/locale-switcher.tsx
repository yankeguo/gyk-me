import { Languages } from "lucide-react";
import { Link, useLocation } from "react-router";

import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import {
  languageTags,
  localeFromPathname,
  localeNames,
  locales,
  localizePath,
} from "~/lib/i18n";
import { useTranslate } from "~/lib/use-i18n";

/**
 * Icon trigger opening a radio menu of locales, mirroring `ModeToggle`.
 * Each option renders as a real link to the same page in that locale.
 */
export function LocaleSwitcher() {
  const t = useTranslate();
  const { pathname } = useLocation();
  const current = localeFromPathname(pathname);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon-sm" className="rounded-full" />
        }
        aria-label={t("lang.label")}
        title={t("lang.label")}
        className="text-muted-foreground hover:text-foreground"
      >
        <Languages />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-36 rounded-xl">
        <DropdownMenuRadioGroup value={current}>
          {locales.map((value) => (
            <DropdownMenuRadioItem
              key={value}
              value={value}
              closeOnClick
              render={
                <Link
                  to={localizePath(pathname, value)}
                  hrefLang={languageTags[value]}
                />
              }
            >
              {localeNames[value]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
