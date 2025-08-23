import Card from "../components/ui/Card";

export default function Home() {
  return (
    <div className="font-sans min-h-screen">
      <section className="mx-auto max-w-6xl p-8 sm:p-12">
        <div className="flex flex-col gap-6 items-center sm:items-start">
          {(() => {
             const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
             return (
               <img
                 className="dark:invert"
                 src={`${basePath}/next.svg`}
                 alt="Next.js logo"
                 width={180}
                 height={38}
               />
             );
           })()}
          <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
            <li className="mb-2 tracking-[-.01em]">
              Get started by editing{" "}
              <code className="bg-black/[.05] dark:bg-white/[.06] font-mono font-semibold px-1 py-0.5 rounded">
                app/page.tsx
              </code>
              .
            </li>
            <li className="tracking-[-.01em]">Save and see your changes instantly.</li>
          </ol>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            <Card
              title="Project Alpha"
              description="A modern web app built with Next.js and Tailwind."
              tags={["Next.js", "Tailwind", "TypeScript"]}
              actions={[{ type: "link", label: "View", href: "#" }]}
            />
            <Card
              title="Data Explorer"
              description="Interactive data visualizations with React 19."
              tags={["React", "Charts"]}
              actions={[{ type: "link", label: "Details", href: "#" }]}
            />
            <Card
              title="Portfolio 2025"
              description="This site, showcasing reusable components."
              tags={["Design System"]}
              actions={[{ type: "link", label: "Learn more", href: "#" }]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
