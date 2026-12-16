import { CHROME_STORE_URL } from "@/lib/site";
import { Icon } from "./Icons";

type Props = {
  /** Where the button sits on the page. Used for testing; not sent anywhere. */
  location: string;
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

/**
 * The only install entry point on the site. It links to the official
 * Chrome Web Store listing; installation always happens there.
 */
export function ChromeButton({ location, label = "Add to Chrome — It's free", size = "md", className = "" }: Props) {
  return (
    <a
      href={CHROME_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-primary btn-${size} ${className}`.trim()}
      data-cta={location}
    >
      <Icon name="plus" size={size === "sm" ? 15 : 17} />
      <span>{label}</span>
      <span className="sr-only"> (opens the Chrome Web Store in a new tab)</span>
    </a>
  );
}
