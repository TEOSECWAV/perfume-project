export default function Loading() {
  return (
    <div className="flex-1 w-full px-8 bg-neutral-100 flex flex-col justify-center items-center gap-4 overflow-hidden">
      <div className="animate-pulse flex justify-start items-start gap-4 overflow-hidden">
        <div className="flex flex-col justify-start items-start gap-2.5 overflow-hidden">
          <div className="size-40 bg-zinc-300 rounded-sm" />
          <div className="w-36 h-4 bg-zinc-300 rounded-sm" />
          <div className="w-24 h-4 bg-zinc-300 rounded-sm" />
        </div>
        <div className="flex flex-col justify-start items-start gap-2.5 overflow-hidden">
          <div className="size-40 bg-zinc-300 rounded-sm" />
          <div className="w-36 h-4 bg-zinc-300 rounded-sm" />
          <div className="w-24 h-4 bg-zinc-300 rounded-sm" />
        </div>
        <div className="flex flex-col justify-start items-start gap-2.5 overflow-hidden">
          <div className="size-40 bg-zinc-300 rounded-sm" />
          <div className="w-36 h-4 bg-zinc-300 rounded-sm" />
          <div className="w-24 h-4 bg-zinc-300 rounded-sm" />
        </div>
      </div>
    </div>
  );
}
