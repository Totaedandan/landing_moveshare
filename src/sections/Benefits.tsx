import iconNetworkUrl from "../assets/icons/benefit-network.svg";
import iconEfficiencyUrl from "../assets/icons/benefit-efficiency.svg";
import iconPaymentsUrl from "../assets/icons/benefit-payments.svg";
import iconCostsUrl from "../assets/icons/benefit-costs.svg";

export default function Benefits() {
  return (
    <section id="benefits" className="py-10 md:py-14">
      <div className="mx-auto w-full max-w-[1180px] px-4 md:px-6">
        {/* Заголовок */}
        <h2 className="font-montserrat text-[22px] md:text-[32px] font-extrabold text-slate-900 leading-[1.2]">
          Why Moving Companies Choose
          <br />
          <span className="text-brand-500">MoveShare</span>
        </h2>

        {/* =================== MOBILE STACK =================== */}
        <div className="mt-5 grid gap-3 md:hidden">
          {/* Expand Your Network */}
          <div className="rounded-[16px] bg-[#F6FAFF] ring-1 ring-[#E7F0FF] p-4 grid grid-cols-[1fr_auto] gap-3 items-start">
            <div>
              <h3 className="text-[18px] font-semibold text-slate-900">Expand Your Network</h3>
              <p className="mt-1 text-[14px] leading-[22px] text-slate-600">
                Connect with verified movers and grow partnerships nationwide.
              </p>
            </div>
            <img src={iconNetworkUrl} alt="" className="w-[44px]" />
          </div>

          {/* Boost Efficiency */}
          <div className="rounded-[16px] bg-[#F6FAFF] ring-1 ring-[#E7F0FF] p-4">
            <img src={iconEfficiencyUrl} alt="" className="w-[480px] mb-3 -ml-1" />
            <h3 className="text-[16px] font-semibold text-slate-900">Boost Efficiency</h3>
            <p className="mt-1 text-[14px] leading-[22px] text-slate-600">
              Fill return loads, reduce empty miles, and maximize fleet usage.
            </p>
          </div>

          {/* Data Insights */}
          <div className="rounded-[16px] bg-[#F6FAFF] ring-1 ring-[#E7F0FF] p-4">
            <h3 className="text-[18px] font-semibold text-slate-900">Data Insights</h3>
            <p className="mt-1 text-[14px] leading-[22px] text-slate-600">
              Track earnings, job distribution, and performance with real-time dashboards.
            </p>
          </div>

          {/* Lower Costs */}
          <div className="relative rounded-[16px] bg-[#262626] p-4 text-white overflow-hidden">
            <h3 className="text-[16px] font-semibold text-brand-400">Lower Costs</h3>
            <p className="mt-1 text-[14px] leading-[22px] text-slate-200">
              Eliminate brokers and middlemen fees.
            </p>
            <img src={iconCostsUrl} alt="" className="absolute right-3 bottom-[-6px] w-[56px]" />
          </div>

          {/* Secure Payments */}
          <div className="rounded-[16px] bg-[#F6FAFF] ring-1 ring-[#E7F0FF] p-4 grid grid-cols-[1fr_auto] gap-3 items-center">
            <div>
              <h3 className="text-[18px] font-semibold text-slate-900">Secure Payments</h3>
              <p className="mt-1 text-[14px] leading-[22px] text-slate-600">
                Built-in payment protection ensures fast and reliable payouts.
              </p>
            </div>
            <img src={iconPaymentsUrl} alt="" className="w-[60px]" />
          </div>
        </div>

        {/* =================== DESKTOP (FIGMA точные размеры) =================== */}
        <div className="mt-8 hidden lg:grid grid-cols-[634px_524px] gap-[21.85px]">
          {/* ЛЕВАЯ КОЛОНКА */}
          <div className="grid grid-rows-[196px_200px] gap-[21.85px]">
            {/* Expand Your Network — 634×196 */}
            <div className="h-[196px] rounded-[16px] bg-[#F6FAFF] ring-1 ring-[#E7F0FF] px-8 py-6 grid grid-cols-[1fr_auto] items-center">
              <div className="max-w-[420px]">
                <h3 className="font-montserrat text-[32px] leading-[1.1] font-semibold text-slate-900">
                  Expand Your Network
                </h3>
                <p className="mt-3 text-[18px] leading-[28px] text-slate-600">
                  Connect with verified movers and grow partnerships nationwide.
                </p>
              </div>
              <img src={iconNetworkUrl} alt="" className="w-[160px]" />
            </div>

            {/* Ниже слева 2 карточки: 371×200 и 241×200 */}
            <div className="grid grid-cols-[371px_241px] gap-[21.85px]">
              {/* Data Insights — 371×200 */}
              <div className="h-[200px] rounded-[16px] bg-[#F6FAFF] ring-1 ring-[#E7F0FF] px-8 py-6">
                <h3 className="font-montserrat text-[32px] leading-[1.1] font-semibold text-slate-900">
                  Data Insights
                </h3>
                <p className="mt-3 text-[18px] leading-[28px] text-slate-600">
                  Track earnings, job distribution, and performance with real-time dashboards.
                </p>
              </div>

              {/* Lower Costs — 241×200 (тёмная) */}
              <div className="relative h-[200px] rounded-[16px] bg-[#262626] text-white px-8 py-6 overflow-hidden">
                <h3 className="font-montserrat text-[26px] leading-[1.15] font-semibold text-brand-400">
                  Lower Costs
                </h3>
                <p className="mt-2 text-[17px] leading-[28px] text-slate-200 max-w-[20rem]">
                  Eliminate brokers and middlemen fees.
                </p>
                {/* ракета вылезает снизу */}
                <img
                  src={iconCostsUrl}
                  alt=""
                  className="absolute right-3 bottom-[0px] w-[120px] select-none pointer-events-none"
                />
              </div>
            </div>
          </div>

          {/* ПРАВАЯ КОЛОНКА */}
          <div className="grid grid-rows-[298px_280px] gap-[21.85px] lg:-mt-[100px]">
            {/* Boost Efficiency — 524×288 */}
            <div className="relative rounded-[16px] bg-[#F6FAFF] ring-1 ring-[#E7F0FF] px-8 pt-8 pb-8 min-h-[288px]">
              <img src={iconEfficiencyUrl} alt="" className="w-[460px] mb-4" />
              <h3 className="mt-[16px] font-montserrat text-[32px] leading-[1.1] font-semibold text-slate-900">
                Boost Efficiency
              </h3>
              <p className="mt-3 text-[17px] leading-7 text-slate-600 max-w-[28rem]">
                Fill return loads, reduce empty miles, and maximize fleet usage.
              </p>
            </div>

            {/* Secure Payments — 524×288 */}
            <div className="relative h-[200px] rounded-[16px] bg-[#F6FAFF] ring-1 ring-[#E7F0FF] px-8 py-6 overflow-hidden grid grid-cols-[1fr_auto] items-center">
              <div className="max-w-[420px]">
                <h3 className="mt-[-60px] font-montserrat text-[26px] leading-[1.1] font-semibold text-slate-900">
                  Secure Payments
                </h3>
                <p className="mt-3 text-[17px] leading-[30px] text-slate-600">
                  Built-in payment protection ensures fast and reliable payouts
                </p>
              </div>
              <img
                src={iconPaymentsUrl}
                alt=""
                className="w-[175px] mr-[-6px] self-end select-none pointer-events-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
