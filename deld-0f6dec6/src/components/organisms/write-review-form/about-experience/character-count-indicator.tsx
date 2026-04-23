type CharacterCountIndicatorProps = {
  charCount: number;
  hasError?: boolean;
};

function CharacterCountIndicator({ charCount, hasError = false }: CharacterCountIndicatorProps) {
  const getCharCountMessage = () => {
    if (hasError && charCount === 0) {
      return "Please write a review";
    }
    if (charCount >= 1000) {
      return "Character limit reached (1000).";
    }
    if (charCount >= 85) {
      return "Don't leave us hanging - what else you got?";
    }
    return "Reviews need to be at least 85 characters.";
  };

  const isUnderMinimum = charCount < 85;
  const showProgressCircle = isUnderMinimum && !(hasError && charCount === 0);
  const showDestructive = hasError && isUnderMinimum;
  const progressPercentage = Math.min((charCount / 85) * 100, 100);
  const circumference = 2 * Math.PI * 6.5;
  const strokeDashoffset = circumference - (progressPercentage / 100) * circumference;

  return (
    <div className="flex items-center gap-2">
      <p className={`text-sm font-medium ${showDestructive ? "text-destructive" : "text-secondary-foreground"}`}>
        {getCharCountMessage()}
      </p>
      {showProgressCircle && (
        <svg width="13" height="13" viewBox="0 0 16 16" className="shrink-0">
          <circle r="6.5" cx="8" cy="8" fill="transparent" stroke="rgb(229, 229, 229)" strokeWidth="2" />
          <circle
            r="6.5"
            cx="8"
            cy="8"
            fill="transparent"
            stroke="rgb(0, 122, 255)"
            strokeWidth="2"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform="rotate(-90 8 8)"
            style={{ transition: "stroke-dashoffset 0.3s ease" }}
          />
        </svg>
      )}
    </div>
  );
}

export { CharacterCountIndicator, type CharacterCountIndicatorProps };
