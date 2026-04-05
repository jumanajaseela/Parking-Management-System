import { useEffect, useState } from "react";
import API from "../../services/api";
import "../../assets/styles.css";

function UserProfile() {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const fetchUser = async () => {
      try {

        const res = await API.get("/auth/me");

        setUser(res.data);

      } catch (error) {

        console.error("Error fetching user:", error);

      }
    };

    fetchUser();

  }, []);

  if (!user) {
    return <h2>Loading profile...</h2>;
  }

  return (

    <div className="container">

      <h1>User Profile</h1>

      <div className="card">

        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>

      </div>

    </div>

  );

}

export default UserProfile;