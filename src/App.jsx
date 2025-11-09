import { BrowserRouter as Router,Routes,Route} from "react-router-dom"
import Login from "./pages/Login";
import Register from "./pages/Register";
// import Records from "./pages/Records";
// import RecordTypes from "./pages/RecordTypes";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        {/*Public*/}
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route element={<ProtectedRoute/>}>
        <Route path="/" element= {<Dashboard/>}/>
        {/* <Route path="/record-types" element= {<RecordTypes/>}/> */}
        {/* <Route path="/records" element= {<Records/>}/> */}
        </Route>
      </Routes>
    </Router>
  )
}

export default App;
