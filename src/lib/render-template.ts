export function renderTemplate(html: string, data: Record<string, unknown>): string {
    let result = html;
    for (const [key, value] of Object.entries(data)) {
        const placeholder = new RegExp(`{{${key}}}`, "g");
        result = result.replace(placeholder, String(value ?? ""));
    }
    return result;
}
