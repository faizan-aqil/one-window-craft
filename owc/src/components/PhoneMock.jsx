import { FaStar } from 'react-icons/fa'

const tones = ['#ffd9b3', '#cfe0ff', '#d6f0e6', '#ffe3e3', '#e5dcff', '#fff0c2']

export default function PhoneMock() {
  return (
    <div className="relative isolate mx-auto flex h-[470px] w-full max-w-[420px] items-center justify-center" aria-hidden="true">
      <div className="art-glow" />
      <div className="phone" data-phone>
        <div className="bg-navy px-4 pb-3 pt-7 text-[11px] font-extrabold text-white">Your Store <span className="text-brand">• Top Rated</span></div>
        <div className="grid grid-cols-2 gap-2.5 p-3">
          {tones.map((t, i) => (
            <div key={i} className="rounded-xl border border-[#edf1f8] p-2">
              <div className="grid h-[62px] place-items-center rounded-lg" style={{ background: t }}>
                <span className="h-6 w-6 rounded-md bg-white/70" />
              </div>
              <div className="mt-2 flex gap-0.5 text-[8px] text-brand">{[0, 1, 2, 3, 4].map((s) => <FaStar key={s} />)}</div>
              <i className="mt-1.5 block h-1.5 w-4/5 rounded bg-[#edf1f7]" />
              <b className="mt-1.5 block text-[10px] text-navy">$ {19 + i * 6}.99</b>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute left-[2%] top-[18%] rounded-xl bg-white px-3 py-2 shadow-[0_12px_30px_#173b7920]"><small className="block text-[9px] text-muted">New orders</small><b className="text-sm text-navy">+128 today</b></div>
      <div className="absolute bottom-[14%] right-[0%] rounded-xl bg-brand px-3 py-2 text-white shadow-brand"><small className="block text-[9px]">Rating</small><b className="text-sm">4.9 ★</b></div>
    </div>
  )
}
