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
};

export default function CoffeeChart({
  radarAroma,
  radarSourness,
  radarSweetness,
  radarRich,
  radarBitterness,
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
    <div>
      <Card className="mb-4">
        <CardHeader className="items-center pb-4">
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
              <Radar
                dataKey="state"
                fill="var(--color-desktop)"
                fillOpacity={0.6}
              />
            </RadarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
