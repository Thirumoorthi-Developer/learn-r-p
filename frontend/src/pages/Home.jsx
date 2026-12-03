import { useEffect, useState } from "react";
import { fetchMessage } from "../api/messageApi";
import MessageCard from "../components/MessageCard";

function Home() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMessage()
      .then((data) => setMessage(data.message))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // return (
  //   <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
  //     {loading && <p className="text-gray-500 text-xl">Loading...</p>}
  //     {error && <p className="text-red-500 text-xl">{error}</p>}
  //     {!loading && !error && <MessageCard text={message} />}
  //   </div>
  // );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <h1>Thirumoorthi Learn React js and Python Fast-api</h1>
    </div>
  );
}

export default Home;