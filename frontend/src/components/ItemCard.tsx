interface Props {
  id: number;
  name: string;
  description: string;
  created_at: string;
}

export default function ItemCard({ id, name, description, created_at }: Props) {
  return (
    <div className="p-4 rounded-lg shadow-md bg-white dark:bg-gray-800 transition-all duration-300 hover:scale-105">
      <h2 className="font-bold text-lg">{name}</h2>
      <p className="text-gray-600 dark:text-gray-300">{description}</p>
      <p className="text-xs text-gray-400 mt-2">
        Created: {new Date(created_at).toLocaleString()}
      </p>
    </div>
  );
}