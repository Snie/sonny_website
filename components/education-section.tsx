"use client";

import { ExternalLink } from "lucide-react";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ContentSection } from "@/components/ui/content-section";
import { type EducationEntry, getEntries } from "@/lib/i18n-content";

export function EducationSection() {
	const t = useTranslations("education");

	const entries = getEntries<EducationEntry>(t.raw("entries"), "education.entries");

	return (
		<ContentSection maxWidth="5xl" heading={t("heading")}>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				{entries.map((entry) => (
					<Card key={entry.degree} className="flex flex-col">
						<CardHeader>
							<CardTitle className="text-xl">{entry.degree}</CardTitle>
							<CardDescription>
								<div className="space-y-1 mt-2">
									<div className="font-medium text-foreground/80">{entry.institution}</div>
									{entry.city && <div className="text-sm">{entry.city}</div>}
									<div className="text-sm">{entry.period}</div>
								</div>
							</CardDescription>
						</CardHeader>
						<CardContent className="flex-1">
							<div className="space-y-2">
								{entry.grade && (
									<div>
										<span className="text-sm font-medium text-muted-foreground">Grade: </span>
										<span className="text-sm text-foreground">{entry.grade}</span>
									</div>
								)}
								{entry.specialisation && (
									<div>
										<span className="text-sm font-medium text-muted-foreground">
											Specialisation:{" "}
										</span>
										<span className="text-sm text-foreground">{entry.specialisation}</span>
									</div>
								)}
								{entry.thesis && (
									<div>
										<span className="text-sm font-medium text-muted-foreground">Thesis: </span>
										<span className="text-sm text-foreground">{entry.thesis}</span>
									</div>
								)}
								{entry.url && (
									<a
										href={entry.url}
										target="_blank"
										rel="noopener noreferrer"
										className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
									>
										{t("verifyCredential")}
										<ExternalLink
											aria-hidden="true"
											className="w-4 h-4 shrink-0 opacity-60 transition-opacity group-hover:opacity-100"
											style={{ color: "var(--icons-primary)" }}
										/>
									</a>
								)}
							</div>
						</CardContent>
					</Card>
				))}
			</div>
		</ContentSection>
	);
}
