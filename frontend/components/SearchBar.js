export default function SearchBar({
  search,
  setSearch,
}) {
  return (
    <input
      className="search-box"
      type="text"
      placeholder="🔍 Search notes..."
      value={search}
      onChange={(event) =>
        setSearch(event.target.value)
      }
    />
  );
}