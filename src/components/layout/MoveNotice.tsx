import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { WORKSHOP_ADDRESS, WORKSHOP_MAP_URL } from "@/lib/site";

export function MoveNotice() {
  const t = useTranslations("moveNotice");

  return (
    <aside aria-labelledby="move-heading" className="bg-[#302822] text-background">
      <Container className="flex flex-col items-center gap-1 py-2.5 text-center lg:flex-row lg:flex-wrap lg:justify-center lg:gap-x-5">
        <p id="move-heading" className="text-sm font-semibold">{t("title")}</p>
        <p className="max-w-md text-balance text-xs leading-snug text-background/90 lg:max-w-none lg:text-sm">
          {t("description")}
        </p>
        <a
          href={WORKSHOP_MAP_URL}
          aria-label={t("mapLabel", { address: WORKSHOP_ADDRESS.streetAddress })}
          className="inline-flex items-center gap-1.5 py-0.5 text-xs font-semibold underline underline-offset-4 hover:decoration-transparent lg:text-sm"
        >
          {WORKSHOP_ADDRESS.streetAddress}
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M2.5 9.5 9 3M3.5 3H9v5.5" />
          </svg>
        </a>
      </Container>
    </aside>
  );
}
