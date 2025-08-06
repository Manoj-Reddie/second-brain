import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { Card } from "../components/Card";

export function SharePage() {
  const { shareLink } = useParams(); // corresponds to :shareLink in route
  const [sharedContents, setSharedContents] = useState<any[]>([]);
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSharedContent = async () => {
      try {
        const response = await axios.get(
          `${BACKEND_URL}/api/v1/brain/share/${shareLink}`
        );
        setSharedContents(response.data.content);
        setUsername(response.data.username);
      } catch (err: any) {
        console.error(err);
        setError("Failed to load shared content.");
      }
    };

    if (shareLink) {
      fetchSharedContent();
    }
  }, [shareLink]);

  return (
    <div className="p-4 min-h-screen bg-gray-100">
      <h1 className="text-2xl font-semibold mb-2">Shared Brain</h1>
      {username && (
        <p className="text-lg mb-4">
          by <span className="font-medium">{username}</span>
        </p>
      )}
      {error && <p className="text-red-500">{error}</p>}
      <div className="flex gap-4 flex-wrap">
        {sharedContents.map(({ type, link, title }) => (
          <Card key={link} type={type} link={link} title={title} />
        ))}
      </div>
    </div>
  );
}
