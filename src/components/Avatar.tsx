// import { useEffect } from "react";

type AvatarProps = {
  name: string;
};

const bgMap: Record<string, string> = {
  orange: "bg-orange-500",
  blue: "bg-blue-500",
  green: "bg-green-500",
  purple: "bg-purple-500",
  pink: "bg-pink-500",
};

export default function Avatar({ name }: AvatarProps) {
  const colors = ["orange", "blue", "green", "purple", "pink"];
  const color = colors[Math.floor(Math.random() * colors.length)];

  return (
    <div
      className={`w-10 h-10 rounded-full text-center p-2 ${bgMap[color]} text-white font-semibold text-md`}
    >
      {name[0].toUpperCase()}
    </div>
  );
}
