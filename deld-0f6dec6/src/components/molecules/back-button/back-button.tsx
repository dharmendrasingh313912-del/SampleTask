"use client";

type BackButtonProps = {
  onClick: () => void;
};

function BackButton(props: BackButtonProps) {
  const { onClick } = props;

  return (
    <button
      type="button"
      onClick={onClick}
      className="mb-6 flex cursor-pointer items-center gap-2 text-blue-600 transition-colors hover:text-blue-700"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M19 12H5M12 19l-7-7 7-7" />
      </svg>
      <span className="font-medium">Back</span>
    </button>
  );
}

export { BackButton };
