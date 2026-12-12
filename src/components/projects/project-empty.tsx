import { FolderOpen } from "lucide-react";
export function ProjectEmpty() {
  return (
    <div className="collection-empty portfolio-empty">
      <FolderOpen size={38} strokeWidth={1.4} aria-hidden="true" />
      <p className="eyebrow">PROJECTS & APPLICATIONS</p>
      <h3>Discuss your technology project with ESSCOM.</h3>
      <p>Describe your service environment, operational needs and project goals. Explore the solution areas below as a starting point for the conversation.</p>
    </div>
  );
}
