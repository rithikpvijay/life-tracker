import { Bed, Droplet, Flame, Heart, type LucideIcon } from "lucide-react";
import StatCardItem from "./StatCardItem";

interface Stat {
  title: string;
  unit: number;
  icon: LucideIcon;
  color: string;
  bgColor: string;
}

const stats: Stat[] = [
  {
    title: "Water liters",
    unit: 1.2,
    icon: Droplet,
    color: "text-blue-dark",
    bgColor: "bg-blue-light",
  },
  {
    title: "Calories",
    unit: 2.54,
    icon: Flame,
    color: "text-yellow-dark",
    bgColor: "bg-yellow-light",
  },
  {
    title: "Beats per minute",
    unit: 124,
    icon: Heart,
    color: "text-red-dark",
    bgColor: "bg-red-light",
  },
  {
    title: "Hours Sleeping",
    unit: 13,
    icon: Bed,
    color: "text-orange-dark",
    bgColor: "bg-orange-light",
  },
];

function StatCards() {
  return (
    <div className="flex items-center justify-between mt-8">
      {stats.map((stat) => (
        <StatCardItem
          title={stat.title}
          unit={stat.unit}
          icon={stat.icon}
          color={stat.color}
          bgColor={stat.bgColor}
        />
      ))}
    </div>
  );
}
export default StatCards;
