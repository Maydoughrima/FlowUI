export default function SectionWrapper({ children, className = "" }) {
  return (
    <section className="w-full">
      <div
        className={`
          w-full
          max-w-[1600px]
          mx-auto
          px-6 sm:px-10 lg:px-16 xl:px-18 py-4
          ${className}
        `}
      >
        {children}
      </div>
    </section>
  );
}
