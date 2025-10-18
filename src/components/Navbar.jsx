import { useNavigate } from "react-router-dom";

export default function Navbar({ userName, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    onLogout();
    navigate("/");
  };

  return (
    <nav style={{
      display:"flex",
      justifyContent:"space-between",
      alignItems:"center",
      padding:"1rem 2rem",
      background: "linear-gradient(45deg,#6a11cb,#2575fc)",
      color:"white",
      boxShadow:"0 5px 15px rgba(0,0,0,0.2)"
    }}>
      <h2>SCHOOL APP</h2>
      <div>
        <span style={{marginRight:"1rem"}}>Hello, {userName}</span>
        <button 
          onClick={handleLogout} 
          style={{
            padding:"0.5rem 1rem",
            border:"none",
            borderRadius:"8px",
            background:"#ff4d4d",
            color:"white",
            cursor:"pointer"
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  )
}
