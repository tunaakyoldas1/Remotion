import { useCurrentFrame, interpolate } from "remotion";

type MyCompProps = {
  title: string;
  subtitle?: string;
  backgroundColor?: string;
};

export const MyComposition: React.FC<MyCompProps> = ({
  title,
  subtitle = "",
  backgroundColor = "#1a1a2e",
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);
  const scale = interpolate(frame, [0, 30], [0.8, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      className="flex flex-col items-center justify-center h-full"
      style={{ backgroundColor }}
    >
      <h1
        className="text-6xl text-white font-bold text-center px-8"
        style={{ opacity, transform: `scale(${scale})` }}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          className="text-2xl text-gray-300 mt-6 text-center px-8"
          style={{ opacity }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
