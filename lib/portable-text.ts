import type { PortableTextBlock } from "@portabletext/types";

export type { PortableTextBlock };

export function portableTextToPlainText(
    value?: string | PortableTextBlock[] | null
): string {
    if (!value) return "";
    if (typeof value === "string") return value;
    if (!Array.isArray(value)) return "";

    return value
        .map((block) => {
            if (!block || typeof block !== "object") return "";
            if (block._type !== "block" || !Array.isArray(block.children)) return "";
            return block.children
                .map((child: any) => (typeof child?.text === "string" ? child.text : ""))
                .join("");
        })
        .filter(Boolean)
        .join("\n\n");
}

export interface TocHeading {
    id: string;
    text: string;
    level: 1 | 2 | 3;
}

export function slugifyHeading(text: string): string {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-");
}

export function extractTocHeadings(blocks: PortableTextBlock[]): TocHeading[] {
    const headings: TocHeading[] = [];
    const slugCounts = new Map<string, number>();

    if (!blocks || !Array.isArray(blocks)) return headings;

    for (const block of blocks) {
        if (block._type !== "block") continue;
        if (block.style !== "h1" && block.style !== "h2" && block.style !== "h3") continue;

        const text =
            block.children
                ?.map((child) => ("text" in child ? child.text : ""))
                .join("") ?? "";

        if (!text.trim()) continue;

        const baseSlug = slugifyHeading(text);
        const count = slugCounts.get(baseSlug) ?? 0;
        slugCounts.set(baseSlug, count + 1);
        const id = count > 0 ? `${baseSlug}-${count + 1}` : baseSlug;

        headings.push({
            id,
            text,
            level: block.style === "h1" ? 1 : block.style === "h2" ? 2 : 3,
        });
    }

    return headings;
}

export function buildHeadingIdMap(
    blocks: PortableTextBlock[]
): Map<string, string> {
    const map = new Map<string, string>();
    const slugCounts = new Map<string, number>();

    if (!blocks || !Array.isArray(blocks)) return map;

    for (const block of blocks) {
        if (block._type !== "block") continue;
        if (block.style !== "h1" && block.style !== "h2" && block.style !== "h3") continue;

        const text =
            block.children
                ?.map((child) => ("text" in child ? child.text : ""))
                .join("") ?? "";

        if (!text.trim() || !block._key) continue;

        const baseSlug = slugifyHeading(text);
        const count = slugCounts.get(baseSlug) ?? 0;
        slugCounts.set(baseSlug, count + 1);
        const id = count > 0 ? `${baseSlug}-${count + 1}` : baseSlug;

        map.set(block._key, id);
    }

    return map;
}
