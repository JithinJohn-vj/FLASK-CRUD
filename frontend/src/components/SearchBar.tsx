interface Props {
  query: string;
  setQuery: (value: string) => void;
}

export default function SearchBar({ query, setQuery }: Props) {
  return (
    <input
      type="text"
      placeholder="Search items..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      className="mb-4 p-2 rounded border border-gray-300 dark:border-gray-700 w-full"
    />
  );
}