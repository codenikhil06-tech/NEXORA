export default function CtaBanner() {
  return (
    <section>
      <div
        className="w cta rv rounded-[28px] px-[18px] py-10 sm:px-6 sm:py-16 text-center bg-[linear-gradient(120deg,#e4e9ff,#f0e6ff,#e4e9ff)] dark:bg-none dark:bg-[#0a1129]"
        style={{
          backgroundSize: "200%",
          animation: "bgMove 10s infinite alternate",
        }}
      >
        <h2 className="text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.18] tracking-[-0.025em] max-w-[760px] font-bold mx-auto mb-[22px]">
          Your Competitors Are Automating. It&apos;s Time to Upgrade Your Business.
        </h2>
        <p className="text-mut max-w-[620px] mx-auto mb-[22px]">
          Don&apos;t let manual processes slow down your business growth. Let&apos;s
          understand your workflow and identify where automation can save your
          time, money and effort.
        </p>
        <a href="#contact" className="btn p w-full sm:w-auto">
          Let&apos;s Automate Your Business
        </a>
      </div>
    </section>
  );
}
