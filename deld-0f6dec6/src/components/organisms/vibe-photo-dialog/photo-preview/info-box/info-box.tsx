"use client";

type InfoBoxProps = {
  restaurantName: string;
  category: string;
};

function InfoBox({ restaurantName, category }: InfoBoxProps) {
  const categoryLabel = category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <div className="flex h-full w-[400px] flex-col border-l border-gray-200 p-8">
      <h2 className="text-2xl font-bold">Photos for {restaurantName}</h2>
      <p className="mt-2 text-lg font-bold text-gray-600">{categoryLabel} photos</p>
    </div>
  );
}

export { InfoBox, type InfoBoxProps };
