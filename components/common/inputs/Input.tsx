import { cn } from "@/lib/utils";
import type { InputHTMLAttributes } from "react";

type InputProps = {
  /** 입력값 */
  value: string;
  /** 바깥 wrapper 클래스 */
  className?: string;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "className">;

/** 채팅용 텍스트 입력 */
export default function Input({
  value,
  onChange,
  placeholder,
  className,
  ...rest
}: InputProps) {
  return (
    <div
      className={cn(
        `flex-1 max-w-4xl rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus-within:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100`,
        className,
      )}
    >
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="h-full w-full bg-transparent outline-none"
        {...rest}
      />
    </div>
  );
}
