type CaloriesDisplayProps = {
  calories: number;
  text: string;
};

export const CaloriesDisplay = ({ calories, text }: CaloriesDisplayProps) => {
  return (
    <div className="text-center space-y-1">
      <div className="text-3xl font-bold text-slate-900 tabular-nums">
        {calories}
      </div>
      <p className="text-sm text-slate-600 font-medium">
        {text}
      </p>
    </div>
  );
};
