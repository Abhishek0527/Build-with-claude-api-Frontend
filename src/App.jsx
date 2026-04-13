import User from "./components/User";
import ChatBot from "./components/ChatBot";
import "./App.css";

function App() {
  return (
    <>
      {/* <User/> */}
      <ChatBot/>
    </>
)
}

export default App;






























// this is manually without redux
//  const [user, setUser] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const fetchusers = async () => {
//     setLoading(true);
//     setError(null);

//    try {
//      const response = await fetch("https://jsonplaceholder.typicode.com/users");
//      const data = await response.json()
//      setUser(data);
//    } catch (error) {
//      setError("Something went wrong");
//    }
//     setLoading(false);
//  }

//   return (
//     <>
//       <div>
//         <button onClick={fetchusers}>
//           ShowUsers
//         </button>
//         {loading && <p>loading...</p>}
//         {error && <p>{error}</p>}
//       </div>
//       <h1>Welcome to hell users!</h1>
//       {user.map((users) => (
//         <p>{ users.name}</p>
//       ))}

//     </>
//   );
// }

// export default App;