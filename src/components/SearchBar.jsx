import "../styles/SearchBar.css";

function SearchBar() {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search student by name..."
      />
    </div>
  );
}

export default SearchBar;
