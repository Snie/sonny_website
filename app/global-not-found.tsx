import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import { getTranslations } from "next-intl/server";
import { defaultLocale } from "@/lib/i18n";
import "./globals.css";

const notoSans = Noto_Sans({
	variable: "--font-noto-sans",
	subsets: ["latin"],
	weight: ["400", "600"],
	display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations({ locale: defaultLocale, namespace: "notFound" });
	return {
		title: t("title"),
		robots: { index: false, follow: false },
	};
}

/**
 * Global 404 for URLs that match no route, including unknown `[locale]` segments.
 * Rendered outside the localized root layout, so it ships its own <html>/<body>.
 */
export default async function GlobalNotFound() {
	const t = await getTranslations({ locale: defaultLocale, namespace: "notFound" });

	return (
		<html lang={defaultLocale} className={`${notoSans.variable} h-full antialiased`}>
			<body className="min-h-full flex flex-col font-sans">
				<main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
					<p className="text-sm font-medium text-muted-foreground">404</p>
					<h1 className="text-2xl font-semibold text-foreground">{t("heading")}</h1>
					<p className="text-muted-foreground">{t("description")}</p>
					<a
						href={`/${defaultLocale}`}
						className="rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
					>
						{t("backHome")}
					</a>
				</main>
			</body>
		</html>
	);
}
