import "../styles/Filter.css";

function Filter() {
  return (
    <div className="filter">
      <select>
        <option>All Departments</option>
        <option>CSE</option>
        <option>ECE</option>
        <option>EEE</option>
        <option>IT</option>
        <option>MECH</option>
      </select>
    </div>
  );
}

export default Filter;
