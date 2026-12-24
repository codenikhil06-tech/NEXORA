import Counter from "./Counter";

export default function Hero() {
  return (
    <section id="home" className="hero-bg pt-[104px] md:pt-[120px] lg:pt-[140px]">
      <div className="w grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="md:text-center lg:text-left">
          <p className="font-bold text-vio mb-3">
            Stop Managing Paperwork. Start Managing Your Business.
          </p>
          <h1 className="text-[clamp(1.9rem,1rem+4vw,3.7rem)] leading-[1.08] tracking-[-0.035em] font-extrabold">
            Your Business Deserves More Than Manual Management.
          </h1>
          <p className="text-mut max-w-[620px] mt-3.5 mb-9 md:mx-auto lg:mx-0">
            We build custom business management systems that automate your daily
            operations, reduce workload, improve efficiency and give you complete
            control over your business.
          </p>
          <div className="flex flex-wrap gap-3 md:justify-center lg:justify-start">
            <a href="#contact" className="btn p w-full sm:w-auto">
              Get Free Consultation
            </a>
            <a href="#services" className="btn w-full sm:w-auto">
              Explore Our Solutions
            </a>
          </div>
          <p className="mt-5 font-semibold">
            Your Business. Your Workflow. Your Custom Software.
          </p>
        </div>

        <div
          className="dash dash-float bg-white dark:bg-[#0f1833] border border-line rounded-[22px] p-3 sm:p-[18px] shadow-[0_30px_70px_#3b3f9a2b] text-[0.72rem] sm:text-[0.8rem] text-left"
          role="img"
          aria-label="Sample business dashboard showing revenue, sales, inventory, employee performance and pending tasks"
        >
          <strong>Business overview</strong>{" "}
          <span className="text-mut">(sample data)</span>
          <div className="grid grid-cols-1 min-[361px]:grid-cols-2 gap-2 sm:gap-2.5 mt-2.5">
            <div className="box border border-line rounded-[12px] p-[9px] sm:p-3 dark:bg-[#0f1833]">
              Revenue this month
              <strong className="block text-[1rem] sm:text-[1.25rem]">
                ₹<Counter target={1248000} />
              </strong>
              <svg className="spark w-full h-[74px] mt-2 overflow-visible" viewBox="0 0 200 70" preserveAspectRatio="none">
                <path d="M0 60 30 48 60 52 90 32 120 40 150 20 200 8" />
              </svg>
            </div>

            <div className="box border border-line rounded-[12px] p-[9px] sm:p-3 dark:bg-[#0f1833]">
              Sales analytics
              <strong className="block text-[1rem] sm:text-[1.25rem]">
                <Counter target={326} /> orders
              </strong>
              <div className="bars flex items-end gap-1.5 h-[74px] mt-2">
                <i style={{ "--h": "40%" }} />
                <i style={{ "--h": "58%" }} />
                <i style={{ "--h": "46%" }} />
                <i style={{ "--h": "72%" }} />
                <i style={{ "--h": "65%" }} />
                <i style={{ "--h": "95%" }} />
              </div>
            </div>

            <div className="box border border-line rounded-[12px] p-[9px] sm:p-3 dark:bg-[#0f1833]">
              Inventory status
              <p>In stock 82%</p>
              <div className="dash-meter h-1.5 bg-tint rounded-[9px] mt-[3px] mb-[7px]">
                <i style={{ "--w": "82%" }} />
              </div>
              <p>Low stock: 14 items</p>
              <div className="dash-meter h-1.5 bg-tint rounded-[9px] mt-[3px] mb-[7px]">
                <i style={{ "--w": "18%" }} />
              </div>
            </div>

            <div className="box border border-line rounded-[12px] p-[9px] sm:p-3 dark:bg-[#0f1833]">
              Employee performance
              <p>Dispatch 91%</p>
              <div className="dash-meter h-1.5 bg-tint rounded-[9px] mt-[3px] mb-[7px]">
                <i style={{ "--w": "91%" }} />
              </div>
              <p>Accounts 76%</p>
              <div className="dash-meter h-1.5 bg-tint rounded-[9px] mt-[3px] mb-[7px]">
                <i style={{ "--w": "76%" }} />
              </div>
            </div>

            <div className="box border border-line rounded-[12px] p-[9px] sm:p-3 dark:bg-[#0f1833]">
              Pending tasks
              <p>☐ Approve purchase order</p>
              <p>☐ Follow up on payment</p>
              <p>☐ Verify stock count</p>
            </div>

            <div className="box border border-line rounded-[12px] p-[9px] sm:p-3 dark:bg-[#0f1833]">
              Business activity
              <div className="bars flex items-end gap-1.5 h-[74px] mt-2">
                <i style={{ "--h": "70%" }} />
                <i style={{ "--h": "50%" }} />
                <i style={{ "--h": "85%" }} />
                <i style={{ "--h": "60%" }} />
                <i style={{ "--h": "90%" }} />
                <i style={{ "--h": "30%" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
