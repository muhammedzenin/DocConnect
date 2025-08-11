import Index from "./components"
import { Route, Routes } from 'react-router-dom';
import Patientacc from "./components/patientacc";
import Logindr from "./components/logindr";
import Loginpt from "./components/loginpt";
function App() {


  return (
    <><><Routes>

      <Route path="/" element={<Index />} />
      <Route path="/patientacc" element={<Patientacc />} />
      <Route path="/logindr" element={<Logindr />} />
      <Route path="/loginpt" element={<Loginpt />} />
    </Routes></></>
  )
}

export default App
