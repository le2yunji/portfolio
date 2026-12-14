type ArrowUpRightProps = {
  className?: string;
};

export function ArrowUpRight({ className = "h-4 w-4" }: ArrowUpRightProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}
