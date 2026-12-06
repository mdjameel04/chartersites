import Link from "next/link";
import { TrendingUp, Waves, Wind, type LucideIcon } from "lucide-react";

type Condition = {
  icon: LucideIcon;
  label: string;
  value: string;
  note: string;
};

// Abhi static data hai. Baad mein weather API se replace kar sakte ho.
const CONDITIONS: Condition[] = [
  { icon: Wind, label: "Wind", value: "12 mph", note: "NE" },
  { icon: Waves, label: "Wave Height", value: "1.5 ft", note: "Light Chop" },
  { icon: TrendingUp, label: "Tide", value: "Rising", note: "Next High: 2:40 PM" },
];

export default function FinalCta() {
  return (
    <section
      aria-label="Marine weather and booking"
      className="bg-white px-5 py-8 sm:px-8 lg:px-10"
    >
      <div className="mx-auto grid w-full max-w-[1680px] items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-10">
        {/* Live marine weather */}
        <div>
          <h2 className="text-lg font-extrabold tracking-tight text-[#0B2338]">
            Live Marine Weather
          </h2>

          <dl className="mt-3 grid grid-cols-3 gap-4 sm:gap-8">
            {CONDITIONS.map(({ icon: Icon, label, value, note }) => (
              <div key={label} className="flex items-start gap-2.5">
                <Icon
                  className="mt-0.5 size-7 shrink-0 text-[#1A7FA8]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-[11px] font-bold text-[#0B2338]">
                    {label}
                  </dt>
                  <dd className="text-base font-extrabold leading-tight text-[#0B2338] sm:text-lg">
                    {value}
                  </dd>
                  <dd className="text-[10px] text-[#66808D]">{note}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        {/* Divider */}
        <div
          aria-hidden="true"
          className="hidden h-16 w-px bg-[#0B2338]/15 lg:block"
        />

        {/* CTA */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:gap-8">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-[#0B2338]">
              Ready for an Adventure?
            </h2>
            <p className="mt-1 max-w-sm text-sm text-[#3D5566]">
              Book your fishing trip today and experience the best of Key
              West&rsquo;s waters!
            </p>
          </div>

          <Link
            href="/#booking"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-sunset px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-black/10 transition hover:brightness-110"
          >
            Book Your Trip →
          </Link>
        </div>
      </div>
    </section>
  );
}