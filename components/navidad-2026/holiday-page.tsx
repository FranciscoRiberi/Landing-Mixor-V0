import { HolidayInteractions } from "./holiday-interactions";

export function HolidayPage({ html }: { html: string }) {
  return (
    <div className="holiday-page">
      <link rel="stylesheet" href="/navidad-2026/styles.css" />
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <HolidayInteractions />
    </div>
  );
}
