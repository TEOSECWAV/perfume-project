export default function NotFound() {
  return (
    <div className="px-8 bg-neutral-100 flex-1 w-full flex flex-col justify-center items-center gap-4 overflow-hidden">
      <h1 className="justify-start text-neutral-400 text-6xl font-bold font-['Noto_Sans_KR']">
        404
      </h1>
      <div className="text-neutral-800 text-2xl font-bold font-['Noto_Sans_KR']">
        페이지를 찾을 수 없어요
      </div>
      <a
        href="/"
        className="text-white text-lg font-bold w-40 h-12 bg-zinc-800 rounded-lg inline-flex justify-center items-center"
      >
        메인으로
      </a>
    </div>
  );
}
