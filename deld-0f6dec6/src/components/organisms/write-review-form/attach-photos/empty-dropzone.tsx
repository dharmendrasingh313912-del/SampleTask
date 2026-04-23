import { Camera } from "lucide-react";
import type { ChangeEvent, RefObject } from "react";

type EmptyDropzoneProps = {
  onFileChange: (e: ChangeEvent<HTMLInputElement>) => void;
  fileInputRef: RefObject<HTMLInputElement | null>;
};

function EmptyDropzone({ onFileChange, fileInputRef }: EmptyDropzoneProps) {
  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      onClick={handleClick}
      className="flex h-[150px] w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-neutral-300 px-8 py-11 text-neutral-700"
    >
      <Camera size={24} className="text-inherit" />
      <p className="text-sm font-bold">Drop photos/videos here or click to browse</p>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*"
        multiple
        onChange={onFileChange}
        className="hidden"
      />
    </div>
  );
}

export { EmptyDropzone, type EmptyDropzoneProps };
