type SubmitButtonProps = {
  children: React.ReactNode;
};

export default function SubmitButton({ children = "전송" }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
    >
      {children}
    </button>
  );
}
