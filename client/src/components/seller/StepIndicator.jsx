
const steps = [
  "Business Information",
  "Documents",
  "Bank & Payout",
  "Review",
  "Done",
];

function StepIndicator({ currentStep }) {
  return (
    <div className="w-full">
      <div className="flex w-full items-start">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;

          return (
            <div
              key={step}
              className="relative flex min-w-0 flex-1 items-center"
            >
              {index > 0 && (
                <div
                  className={`absolute right-[calc(50%+17px)] h-[1px] w-[calc(100%-34px)] ${
                    isCompleted || isActive ? "bg-[#8e3c78]" : "bg-[#ded9d9]"
                  }`}
                />
              )}
              <div className="relative z-10 flex items-center gap-2">
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    isCompleted
                      ? "bg-[#7d376b] text-white"
                      : isActive
                        ? "bg-[#7d376b] text-white"
                        : "border border-[#aaa4aa] bg-white text-[#5d565b]"
                  }`}
                >
                  {isCompleted ? "✓" : stepNumber}
                </div>
                <span
                  className={`hidden whitespace-nowrap text-[11px] lg:block ${
                    isActive || isCompleted ? "font-bold text-[#5a5454]" : "text-[#777171]"
                  }`}
                >
                  {step}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default StepIndicator;
