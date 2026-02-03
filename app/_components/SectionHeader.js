export default function SectionHeader({
  heading,
  description,
  headingColor,
  headingSize,
  descriptionSize,
  descriptionColor,
  padding,
}) {
  return (
    <div
      className={`flex flex-col justify-center items-center gap-y-3 md:gap-4 ${
        padding || "py-5 md:py-10"
      }`}
    >
      <h1
        className={`${headingSize || "text-3xl md:text-5xl"} ${
          headingColor || "text-gray-800"
        }`}
      >
        {heading}
      </h1>
      <p
        className={`${
          descriptionSize || "text-md md:text-xl"
        } text-center  text-gray-600 px-3 ${
          descriptionColor || "text-gray-600"
        }`}
      >
        {description}
      </p>
    </div>
  );
}
