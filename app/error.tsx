"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="px-8 bg-neutral-100 flex-1 w-full flex flex-col justify-center items-center gap-4 overflow-hidden">
      <h1 className="justify-start text-neutral-800 text-2xl font-bold font-['Noto_Sans_KR']">
        문제가 생겼어요
      </h1>
      <p className="justify-start text-neutral-500 text-base font-normal font-['Noto_Sans_KR']">
        잠시 뒤에 다시 시도해 주세요
      </p>
      <div className="flex gap-3">
        <button
          onClick={() => reset()}
          className=" text-white text-lg font-bold font-['Noto_Sans_KR'] w-36 h-12 bg-zinc-800 rounded-lg inline-flex justify-center items-center overflow-hidden"
        >
          다시 시도
        </button>
        <a
          href="/"
          className="text-zinc-800 text-lg font-bold font-['Noto_Sans_KR'] w-36 h-12 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-zinc-800 inline-flex justify-center items-center overflow-hidden"
        >
          메인으로
        </a>
      </div>
    </div>
  );
}
