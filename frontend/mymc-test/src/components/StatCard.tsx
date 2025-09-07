type Props = {
  label: string;
  value: string | number;
  children?: React.ReactNode;
};

export function StatCard({ label, value, children }: Props) {
  return (
    <card className="md:flex justify-center text-center gap-4 items-center rounded-xl border w-full border-slate-200  p-4">
      <div>
        <div className="text-sm  text-slate-600 ">{label}</div>
        <div className="text-2xl  font-semibold text-slate-900">{value}</div>
      </div>
      <div className="">{children}</div>
    </card>
  );
}
