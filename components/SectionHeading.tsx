import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
  title: string;
  className?: string;
};

export function SectionHeading({ title, className = "" }: SectionHeadingProps) {
  return (
    <h2 className={`${styles.sectionHeading} ${className}`.trim()}>
      {title}
    </h2>
  );
}
