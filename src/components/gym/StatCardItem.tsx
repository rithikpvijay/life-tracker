import type { LucideIcon } from "lucide-react";
import Card from "../ui/Card";

interface CardItem {
  title: string;
  unit: number;
  icon: LucideIcon;
  color: string;
  bgColor: string;
}

function StatCardItem(props: CardItem) {
  return (
    <Card key={props.title} className="w-50">
      <div className="flex items-center justify-between">
        <h1 className="font-semibold text-[24px]">{props.unit}</h1>
        <div
          className={`h-10 w-10 flex items-center justify-center rounded-full bg-${props.bgColor}`}
        >
          <props.icon className={`text-${props.color}`} />
        </div>
      </div>
      <p className="pt-2 text-text-gray text-[14px]">{props.title}</p>
    </Card>
  );
}

export default StatCardItem;
