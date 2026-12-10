import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/presentation/components/atoms/ButtonLink";
import { StatusScreen } from "@/presentation/components/templates/StatusScreen";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("NotFound");
  // Next adds noindex to 404 responses itself.
  return { title: t("title") };
}

export default async function NotFound() {
  const t = await getTranslations("NotFound");
  return (
    <StatusScreen code="404" title={t("title")} text={t("text")}>
      <ButtonLink href="/">{t("back")}</ButtonLink>
    </StatusScreen>
  );
}
