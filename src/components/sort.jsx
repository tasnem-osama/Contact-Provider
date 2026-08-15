function SortSelect({ sortOrder, setSortOrder }) {
  return (
    <div className="sort-wrapper">
      <label htmlFor="sort">
        Sort by
      </label>

      <select
        id="sort"
        value={sortOrder}
        onChange={(event) =>
          setSortOrder(event.target.value)
        }
      >
        <option value="default">
          Default Order
        </option>

        <option value="az">
          Name A - Z
        </option>

        <option value="za">
          Name Z - A
        </option>
      </select>
    </div>
  );
}

export default SortSelect;