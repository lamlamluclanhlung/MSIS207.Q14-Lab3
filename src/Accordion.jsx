import { useState } from "react";
import Panel from "./Panel.jsx";

export default function Accordion() {
  const [activeIndex, setActiveIndex] = useState(null);

  const items = [
    { title: "About React", content: "React is a library for building UIs declaratively with components." },
    { title: "About Vite", content: "Vite is a blazing-fast dev server and build tool." },
    { title: "Why Accordion?", content: "Accordions help organize content into collapsible sections." },
  ];

  return (
    <div className="accordion">
      {items.map((it, idx) => (
        <Panel
          key={idx}
          title={it.title}
          isActive={activeIndex === idx}
          onShow={() => setActiveIndex(idx)}
        >
          {it.content}
        </Panel>
      ))}
    </div>
  );
}
