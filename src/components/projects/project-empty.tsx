import { FolderOpen } from "lucide-react";
import { PrimaryButton } from "@/components/ui/buttons";

export function ProjectEmpty() {
  return (
    <div className="collection-empty">
      <FolderOpen size={38} strokeWidth={1.4} aria-hidden="true" />
      <h2>Project stories are on the way</h2>
      <p>We only publish work with the client’s permission. Planning something similar? Tell us about your site.</p>
      <PrimaryButton href="/contact/#enquiry">Discuss your project</PrimaryButton>
    </div>
  );
}
