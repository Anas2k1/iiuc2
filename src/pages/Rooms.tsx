import { useEffect, useState } from "react";
import { Navigation } from "@/components/ui/navigation";
import { fetchRooms } from "@/lib/roomApi";

const Rooms = () => {
  const [rooms, setRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRooms()
      .then(data => setRooms(data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="container mx-auto py-16">
        <h1 className="text-4xl font-bold mb-6">Rooms</h1>
        <p className="mb-8 text-lg text-muted-foreground">Browse all available rooms and their details.</p>
        <div className="bg-background rounded-lg shadow p-8">
          {loading ? (
            <div className="text-center text-muted-foreground">Loading rooms...</div>
          ) : rooms.length === 0 ? (
            <div className="text-center text-muted-foreground">No rooms found.</div>
          ) : (
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {rooms.map(room => (
                <li key={room._id || room.id} className="bg-card rounded shadow p-4">
                  <div className="font-bold text-primary text-lg mb-1">{room.name}</div>
                  <div className="text-muted-foreground text-sm mb-1">Block: {room.block} | Floor: {room.floor}</div>
                  <div className="text-muted-foreground text-sm mb-1">Capacity: {room.capacity}</div>
                  <div className="text-muted-foreground text-sm mb-1">Status: {room.status}</div>
                  <div className="mb-1">{room.description || <span className="italic text-muted-foreground">No description provided.</span>}</div>
                  <div className="text-xs text-muted-foreground mt-2">
                    <span className="font-semibold">Available Components:</span>
                    <ul className="list-disc list-inside">
                      <li>WiFi: {room.hasWifi ? 'Yes' : 'No'}</li>
                      <li>Projector: {room.hasProjector ? 'Yes' : 'No'}</li>
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
};

export default Rooms;
