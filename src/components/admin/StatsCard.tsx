import { formatNumber } from "@/utils/formatUtil";
import { Card, CardHeader } from "../ui/card";

type Props = {
  label : string;
  value : number;
};

const StatsCard = ({label, value}: Props) => {
  return (
    <div>
      <Card>
        <CardHeader className="flex flex-row justify-between items-center">
          <h1 className="text-3xl font-semibold">{label}</h1>
          <span className="text-2xl font-semibold">{formatNumber(value)}</span>
        </CardHeader>
      </Card>
    </div>
  );
};

export default StatsCard;
