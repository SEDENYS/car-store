import Link from "next/link";
import styles from "./PrimaryButton.module.css";

type PrimaryButtonProps = {
  children: React.ReactNode;
  variant?: "filled" | "outline";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  ariaLabel?: string;
};

export function PrimaryButton({
  children,
  variant = "filled",
  href,
  onClick,
  type = "button",
  className,
  ariaLabel,
}: PrimaryButtonProps) {
  const classNames = [
    styles.button,
    variant === "outline" ? styles.button_outline : styles.button_filled,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const commonProps = {
    className: classNames,
    "aria-label": ariaLabel,
  };

  if (href) {
    return (
      <Link href={href} {...commonProps}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} {...commonProps}>
      {children}
    </button>
  );
}
