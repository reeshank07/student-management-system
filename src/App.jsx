import Navbar from "./components/Navbar";
import StudentForm from "./components/StudentForm";
import SearchBar from "./components/SearchBar";
import Filter from "./components/Filter";
import StudentList from "./components/StudentList";
import Statistics from "./components/Statistics";


function App() {
  return (
    <>
      <Navbar />

      <SearchBar />

      <Filter />

      <StudentForm />

      <StudentList />

      <Statistics />
    </>
  );
}

export default App;