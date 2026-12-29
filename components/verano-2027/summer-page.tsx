import { SummerInteractions } from "./summer-interactions";

export function SummerPage({ html }: { html: string }) {
  return (
    <div className="summer-page">
      <link rel="stylesheet" href="/verano-2027/styles.css" />
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <SummerInteractions />
    </div>
  );
}
