import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
} from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

type Props = {
  radarAroma: number;
  radarSourness: number;
  radarSweetness: number;
  radarRich: number;
  radarBitterness: number;

  className: string;
};

export default function CoffeeChart({
  radarAroma,
  radarSourness,
  radarSweetness,
  radarRich,
  radarBitterness,
  className,
}: Props) {
  //チャート回りの宣言
  const chartData = [
    { name: '香り', state: radarAroma, fullmark: 10 },
    { name: '酸味', state: radarSourness, fullmark: 5 },
    { name: '甘み', state: radarSweetness, fullmark: 5 },
    { name: 'コク', state: radarRich, fullmark: 5 },
    { name: '苦み', state: radarBitterness, fullmark: 10 },
  ];
  const chartConfig = {
    state: {
      label: 'State',
      color: 'var(--chart-1)',
    },
  } satisfies ChartConfig;

  return (
    <div className={className}>
      <Card className="mb-0">
        <CardHeader className="items-center pb-2">
          <CardTitle>コーヒーの特徴</CardTitle>
          <CardDescription>数値が高くなるほどクセが強いです</CardDescription>
        </CardHeader>
        <CardContent className="pb-0">
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square max-h-[250px]"
          >
            <RadarChart data={chartData}>
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <PolarAngleAxis dataKey="name" />
              <PolarRadiusAxis domain={[0, 5]} />
              <PolarGrid />
              <Radar dataKey="state" fill="#7b5544" fillOpacity={0.8} />
            </RadarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
