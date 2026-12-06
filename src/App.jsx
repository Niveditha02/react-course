import UserContext from "./userContext";
import Header from "./Header.jsx";

function App(){
  const username = "Niveditha";

  return(
    <UserContext.Provider value={username}>
      <Header/>
    </UserContext.Provider>
  );
}

export default App;