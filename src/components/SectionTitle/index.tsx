type SectionTitleProps = {
  title: string;
  icon: React.ReactNode;
};

export function SectionTitle({
  title,
  icon,
}: SectionTitleProps) {
  return (
    <div className="flex items-center justify-center gap-4 mb-12">

      <div
        className="
          flex items-center justify-center
          w-14 h-14
          rounded-2xl

          bg-linear-to-br
          from-blue-500/10
          to-slate-900

          border border-blue-400/20

          shadow-[0_0_25px_rgba(59,130,246,0.15)]

          backdrop-blur-xl
        "
      >
        <div
          className="
            text-(--main-color)
            drop-shadow-[0_0_10px_var(--main-color)]
            text-2xl
          "
        >
          {icon}
        </div>
      </div>

      <h2 className="text-[2.5rem] font-bold tracking-wide">
        {title}
      </h2>

    </div>
  );
}