function getStarColorClass(rating: number): string {
  if (rating === 0) {
    return "";
  }

  if (rating === 5) {
    return "text-[#FB443C]";
  } else if (rating >= 4) {
    return "text-[#FF633D]";
  } else if (rating >= 3) {
    return "text-[#FF8742]";
  } else if (rating >= 2) {
    return "text-[#FFAD48]";
  } else {
    return "text-[#FFCC4C]";
  }
}

export { getStarColorClass };
