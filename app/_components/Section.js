export default function Section({ children, customStyles }) {
  return (
    <div
      className={`w-full md:w-11/12 2xl:w-3/4 flex flex-col gap-5 xl:gap-10 p-2 ${
        customStyles || ""
      }`}
    >
      {children}
    </div>
  );
}
