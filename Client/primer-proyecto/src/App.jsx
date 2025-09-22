import Axios from "axios";
import { use, useState } from 'react';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css';



function App() {
  
  const [nombre,setNombre]=useState("");
  const [edad,setEdad]=useState("0");
  const [pais,setPais]=useState("");
  const [cargo,setCargo]=useState("");
  const [anios,setAnios]=useState("0");
  const [id,setId]=useState("0");

  const [editar,setEditar]=useState(false);

  const [empleadosList,setEmpleados]=useState([]);
  
const add= ()=>{
  Axios.post("http://localhost:3001/create",{
    nombre:nombre,
    edad:edad,
    pais:pais,
    cargo:cargo,
    anios:anios
  }).then(()=>{
    alert("Empleado registrado");
    limpiar();
  });
}

const update= ()=>{
  Axios.put(`http://localhost:3001/update/${id}`,{
    id:id,
    nombre:nombre,
    edad:edad,
    pais:pais,
    cargo:cargo,
    anios:anios
  }).then(()=>{
   getEmpleados();
   limpiar();
  
  });
}

const deleted= (id)=>{
  Axios.delete(`http://localhost:3001/delete/${id}`,{
  }).then(()=>{
   getEmpleados();
   limpiar();
  
  });
}
const limpiar= ()=>{
 setAnios("");
 setNombre("");
 setCargo("");
 setEdad("");
 setPais("");
 setId("");
 setEditar(false);
}

const editarEmpleado=(val)=>{
setEditar(true);

setNombre(val.nombre);
setEdad(val.edad);
setCargo(val.pais);
setPais(val.cargo);
setAnios(val.anios);
setId(val.id);

}

const getEmpleados= ()=>{
  Axios.get("http://localhost:3001/empleados",{}).then((response)=>{
    setEmpleados(response.data);
  });
}

getEmpleados();

  return (
  
    <div className="App">
      <div className='datos'>
       <label htmlFor="">Nombre: <input value={nombre} type="text" onChange={(event)=>{
        setNombre(event.target.value);
       }} /></label>
        <label htmlFor="">Edad: <input value={edad} type="number" 
       onChange={(event)=>{
        setEdad(event.target.value);
       }} /></label>
         <label htmlFor="">Pais: <input value={pais} type="text" 
         onChange={(event)=>{
        setPais(event.target.value);
       }}/></label>
          <label htmlFor="">Cargo: <input value={cargo} type="text" 
          onChange={(event)=>{
        setCargo(event.target.value);
       }}/></label>
           <label htmlFor="">Años: <input value={anios} type="number" 
               onChange={(event)=>{
        setAnios(event.target.value);
       }} /></label>
         {
          editar==true?
          <div>  
          <button onClick={update}>Actualizar</button><br />
           <button onClick={limpiar}>Eliminar</button>
          </div>
          :<button onClick={add}>Registrar</button>
         }
           
      </div>
    

    <table className="table">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Nombre</th>
      <th scope="col">Edad</th>
      <th scope="col">Pais</th>
      <th scope="col">Cargo</th>
      <th scope="col">Experiencia</th>
      <th scope="col">Acciones</th>
    </tr>
  </thead>
  <tbody>
   
       {
       empleadosList.map((val,key)=>{
       return  <tr key={val.id}>
       
        <th scope="row">{val.id}</th>
      <td>{val.nombre}</td>
      <td>{val.edad}</td>
      <td>{val.pais}</td>
      <td>{val.cargo}</td>
      <td>{val.anios}</td>

       <td> 
        <button  onClick={()=>{
          editarEmpleado(val);
        }}>Editar</button>
        <button onClick={()=>{deleted(val.id);}}>Eliminar</button>
      </td>
      
        </tr>
       })
       }
      
     
   
   
  </tbody>
</table>
       

      
     
     </div>
    
  )
  
}

export default App;
