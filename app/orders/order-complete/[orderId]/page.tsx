import Link from "next/link";

export default async function CompletePage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  return (
    <main className="mx-auto w-full max-w-5xl p-6 text-center">
      <h1 className="mt-16 text-3xl font-bold">주문이 완료됐어요</h1>
      <p className="mt-3 text-gray-600">주문번호 {orderId}</p>

      <section className="mx-auto mt-8 flex w-full max-w-3xl flex-col gap-4 rounded-xl bg-neutral-100 p-8 text-left">
        <div className="flex items-center justify-between">
          <span className="shrink-0 text-lg text-zinc-600">주문 상품</span>
          <span className="text-lg font-bold text-neutral-800">
            향수 이름 외 1개
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="shrink-0 text-lg text-zinc-600">받는 사람</span>
          <span className="min-w-0 wrap-break-word text-right text-lg font-bold text-neutral-800">
            이름
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="shrink-0 text-lg text-zinc-600">배송지</span>
          <span className="min-w-0 wrap-break-word text-right text-lg font-bold text-neutral-800">
            주소
          </span>
        </div>
        <div className="h-px w-full bg-zinc-300" />
        <div className="flex items-center justify-between gap-4">
          <span className="shrink-0 text-lg text-zinc-600">결제 금액</span>
          <span className="text-2xl font-bold text-neutral-800 sm:text-3xl">
            000,000원
          </span>
        </div>
      </section>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          href="/mypage/orders"
          className="rounded-md border border-gray-800 px-16 py-3 font-semibold"
        >
          주문 내역 보기
        </Link>
        <Link
          href="/"
          className="rounded-md bg-gray-800 px-16 py-3 font-semibold text-white"
        >
          쇼핑 계속하기
        </Link>
      </div>
    </main>
  );
}
