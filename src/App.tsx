import "./App.css";
// Como norma los componentes se escriben en mayuscula
// y se importan con { nombre }
import MyButton from "./components/MyButton";
import Contain from "./Contain";
import CounterButton from "./components/CounterButton";

//aqui la arrow function se eleva al inicio del contexto de ejecucion
const App = () => {
  const user = {
    name: "Juan",
    age: 20,
    city: "Madrid",
    country: "Spain",
    isAdmin: true,
    image: "https://ui-avatars.com/api/?name=John+Doe&background=random",
    loggeIn: true,
  };
  //destructuracion de objetos
  const { name, age, city, country, isAdmin, image, loggeIn } = user;

  if (!loggeIn) {
    return (
      <>
        <h1>No estas logueado</h1>
        <p>Por favor, inicia sesión para continuar</p>
        <button>Iniciar sesión</button>
      </>
    );
  }

  return (
    <div className="app_main">
      <div className="app_main_left">
        {user.name && <h2>Hola {name}</h2>} {/* short circuit evaluation */}
        <p>Edad: {age}</p>
        <p>Ciudad: {city}</p>
        <p>Pais: {country}</p>
        <p>Admin: {isAdmin ? "Si" : "No"}</p>
        {/*condicional ternario*/}
        <img
          src={image}
          alt={`Imagen de ${name}`}
          width={100}
          height={100}
          style={{
            borderRadius: "50%",
            border: "1px solid #000",
            padding: "10px",
            margin: "10px",
            backgroundColor: "#fff",
          }}
        />
      </div>
      <div className="app_main_right">
        <div>
          <Contain />
        </div>
        <div>
          <MyButton text="Haz click" />
        </div>
      </div>
      <div className="app_main_counter">
        <CounterButton />
      </div>
    </div>
  );
};

export default App;

// Aqui la funcion se eleva al inicio del contexto de ejecucion
// por lo que se puede llamar antes de ser declarada
//function MyButton(){
//  return(
//    <button>Mi boton</button>
//  )
//}

//la diferencia entre una funcion y una arrow function es que la arrow function no tiene su propio this,
//por lo que se debe usar el this de la funcion padre

// Tienen diferencia de hoisting, la funcion se eleva al inicio del contexto de ejecucion,
