import Counter from "./Counter";

export default function Stats() {
  return (
    <div className="w grid grid-cols-2 sm:grid-cols-3 text-center gap-4 py-[30px] border-y border-line">
      <div className="col-span-2 sm:col-span-1">
        <b className="text-[1.7rem] sm:text-[2.2rem] text-blue block">
          <Counter target={12} />+
        </b>
        Clients
      </div>
      <div>
        <b className="text-[1.7rem] sm:text-[2.2rem] text-blue block">
          <Counter target={10} />
        </b>
        Solution areas
      </div>
      <div>
        <b className="text-[1.7rem] sm:text-[2.2rem] text-blue block">
          <Counter target={100} />%
        </b>
        Shaped to your workflow
      </div>
    </div>
  );
}
