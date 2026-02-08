import SearchBar from "./SearchBar";

function Header({ searchTerm, setSearchTerm }) {
  return (
    <header className="header">
      <h1>Creative Agency Portfolio</h1>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
    </header>
  );
}

export default Header;
