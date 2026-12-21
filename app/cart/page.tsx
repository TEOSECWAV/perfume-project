const cartItems = [
  {
    id: "jomalone-12553",
    name: "잉글리쉬 페어 앤 프리지아 코롱",
    brand: "조 말론 런던",
    price: 245000,
    volume_ml: 100,
    qty: 2,
  },
  {
    id: "dior-Y0000393",
    name: "미스 디올 오 드 퍼퓸",
    brand: "디올",
    price: 128000,
    volume_ml: 30,
    qty: 3,
  },
];

export default function CartPage() {
  return (
    <div className="w-full px-20 py-16 bg-white inline-flex flex-col justify-start items-start gap-8 overflow-hidden">
      <div className="justify-start text-neutral-800 text-3xl font-bold font-['Noto_Sans_KR']">
        장바구니
      </div>
      <div className="w-full flex justify-start items-start gap-10 overflow-hidden">
        <div className="flex-1 rounded-xl outline outline-1 outline-offset-[-1px] outline-zinc-300 inline-flex flex-col justify-start items-start overflow-hidden">
          <div className="w-full px-6 py-5 bg-neutral-100 inline-flex justify-between items-center overflow-hidden">
            <div className="size- flex justify-start items-center gap-3 overflow-hidden">
              <input
                type="checkbox"
                className="size-6 bg-white rounded-sm border-2 border-stone-500"
              />
              <div className="justify-start text-neutral-800 text-lg font-bold font-['Noto_Sans_KR']">
                전체 선택 (2/3)
              </div>
            </div>
            <div className="size- flex justify-start items-start gap-2 overflow-hidden">
              <button className="w-28 h-10 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-zinc-800 flex justify-center items-center overflow-hidden text-zinc-800 text-lg font-bold">
                선택 삭제
              </button>
              <button className="w-40 h-10 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-zinc-800 flex justify-center items-center overflow-hidden text-zinc-800 text-lg font-bold">
                장바구니 비우기
              </button>
            </div>
          </div>
          <div className="w-full px-6 py-5 bg-white border-t border-neutral-200 inline-flex justify-start items-center gap-4 overflow-hidden">
            <input
              type="checkbox"
              className="size-6 bg-white rounded-sm border-2 border-stone-500"
            />
            <div className="size-28 bg-zinc-300 flex justify-center items-center overflow-hidden">
              <div className="justify-start text-neutral-500 text-xl font-normal font-['Noto_Sans_KR']">
                사진
              </div>
            </div>
            <div className="w-56 inline-flex flex-col justify-start items-start gap-1.5 overflow-hidden">
              <div className="justify-start text-neutral-800 text-xl font-bold font-['Noto_Sans_KR']">
                향수 이름
              </div>
              <div className="justify-start text-neutral-500 text-base font-normal font-['Noto_Sans_KR']">
                브랜드 · 00ml
              </div>
              <div className="justify-start text-zinc-600 text-base font-normal font-['Noto_Sans_KR']">
                ml당 0,000원
              </div>
            </div>
            <div className="size- flex justify-start items-start overflow-hidden">
              <button className="size-12 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-zinc-800 flex justify-center items-center overflow-hidden text-zinc-800 text-lg font-bold">
                -
              </button>
              <div className="w-14 h-12 bg-white outline outline-1 outline-offset-[-1px] outline-neutral-400 flex justify-center items-center overflow-hidden">
                <div className="justify-start text-neutral-800 text-lg font-bold font-['Noto_Sans_KR']">
                  1
                </div>
              </div>
              <button className="size-12 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-zinc-800 flex justify-center items-center overflow-hidden text-zinc-800 text-lg font-bold">
                +
              </button>
            </div>
            <div className="w-36 justify-start text-neutral-800 text-xl font-bold font-['Noto_Sans_KR']">
              000,000원
            </div>
            <button className="w-20 h-10 bg-white rounded-lg outline outline-1 outline-offset-[-1px] outline-zinc-800 flex justify-center items-center overflow-hidden text-zinc-800 text-lg font-bold">
              삭제
            </button>
          </div>
        </div>
        <div className="size- inline-flex flex-col justify-start items-start gap-4 shrink-0">
          <div className="w-96 p-8 bg-neutral-100 rounded-xl flex flex-col justify-start items-start gap-5 overflow-hidden">
            <div className="justify-start text-neutral-800 text-xl font-bold font-['Noto_Sans_KR']">
              결제 예정 금액
            </div>
            <div className="w-80 inline-flex justify-between items-center overflow-hidden">
              <div className="justify-start text-zinc-600 text-lg font-normal font-['Noto_Sans_KR']">
                상품 금액
              </div>
              <div className="justify-start text-neutral-800 text-lg font-bold font-['Noto_Sans_KR']">
                000,000원
              </div>
            </div>
            <div className="w-80 inline-flex justify-between items-center overflow-hidden">
              <div className="justify-start text-zinc-600 text-lg font-normal font-['Noto_Sans_KR']">
                배송비
              </div>
              <div className="justify-start text-neutral-800 text-lg font-bold font-['Noto_Sans_KR']">
                0원
              </div>
            </div>
            <div className="w-80 h-px bg-zinc-300" />
            <div className="w-80 inline-flex justify-between items-center overflow-hidden">
              <div className="justify-start text-zinc-600 text-lg font-normal font-['Noto_Sans_KR']">
                합계
              </div>
              <div className="justify-start text-neutral-800 text-3xl font-bold font-['Noto_Sans_KR']">
                000,000원
              </div>
            </div>
            <button className="w-80 h-14 bg-zinc-800 rounded-lg outline outline-1 outline-offset-[-1px] outline-zinc-800 inline-flex justify-center items-center overflow-hidden text-white text-lg font-bold">
              주문하기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
