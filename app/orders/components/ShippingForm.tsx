export default function ShippingForm() {
  return (
    <section className="mt-6 rounded-lg border p-4">
      <h2 className="font-semibold">배송 정보</h2>

      <label className="mt-3 block text-sm font-semibold">받는 사람</label>
      <input
        type="text"
        placeholder="이름"
        className="mt-1 w-full rounded-md border px-3 py-2"
      />
      <label className="mt-3 block text-sm font-semibold">연락처</label>
      <input
        type="tel"
        placeholder="010-0000-0000"
        className="mt-1 w-full rounded-md border px-3 py-2"
      />
      <label className="mt-3 block text-sm font-semibold">주소</label>
      <input
        type="text"
        placeholder="주소"
        className="mt-1 w-full rounded-md border px-3 py-2"
      />
      <label className="mt-3 block text-sm font-semibold">상제 주소</label>
      <input
        type="text"
        placeholder="동, 호수"
        className="mt-1 w-full rounded-md border px-3 py-2"
      />
    </section>
  );
}
