import PrivateLayout from "./layouts/PrivateLayout";
import {Routes, Route} from 'react-router'
import Dashboard from "./pages/user/Dashboard";

export default function(){
  return(
    <Routes>
      <Route element={<PrivateLayout />}>
        <Route path="/" element={<Dashboard />}/>
      </Route>
    </Routes>
  )
}