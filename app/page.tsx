'use client';

import { useState, useEffect } from 'react';

interface Profile {
  id: number;
  name: string;
  age: number;
  bio: string;
  county: string;
  distance: number;
  interests: string[];
  photo: string;
}

const mockProfiles: Profile[] = [
  { id: 1, name: "Amina", age: 25, bio: "Love hiking and chai. Looking for genuine connection.", county: "Nairobi", distance: 2.5, interests: ["Travel", "Music", "Food"], photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400" },
  { id: 2, name: "Brian", age: 28, bio: "Techie by day, football fan by night. Mombasa vibes.", county: "Mombasa", distance: 5.1, interests: ["Sports", "Tech", "Beach"], photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" },
  { id: 3, name: "Wanjiku", age: 23, bio: "Student mode: studying hard, living harder. Kisumu native.", county: "Kisumu", distance: 1.8, interests: ["Books", "Dance", "Church"], photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400" },
  { id: 4, name: "David", age: 30, bio: "Professional in Kiambu. Let's build something real.", county: "Kiambu", distance: 8.2, interests: ["Business", "Fitness", "Travel"], photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400" },
];

export default function Home() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matches, setMatches] = useState<Profile[]>([]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        (err) => setError('Location permission needed for nearby matches. ' + err.message)
      );
    } else {
      setError('Geolocation not supported.');
    }
  }, []);

  const handleLike = () => {
    if (currentIndex < mockProfiles.length) {
      setMatches([...matches, mockProfiles[currentIndex]]);
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePass = () => {
    setCurrentIndex(currentIndex + 1);
  };

  const currentProfile = mockProfiles[currentIndex];

  return (
    <div className="max-w-md mx-auto p-4 min-h-screen flex flex-col">
      <header className="text-center py-6">
        <h1 className="text-4xl font-bold text-pink-600">Mtaani Connect</h1>
        <p className="text-gray-600 mt-2">Karibu! Find your match nearby in Kenya 🇰🇪</p>
        {location && <p className="text-sm text-green-600 mt-1">Location enabled: {location.lat.toFixed(2)}, {location.lng.toFixed(2)}</p>}
        {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
      </header>

      <main className="flex-1 flex flex-col items-center justify-center">
        {currentProfile ? (
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden w-full max-w-sm">
            <img src={currentProfile.photo} alt={currentProfile.name} className="w-full h-80 object-cover" />
            <div className="p-6">
              <h2 className="text-2xl font-bold">{currentProfile.name}, {currentProfile.age}</h2>
              <p className="text-gray-500">{currentProfile.county} • {currentProfile.distance} km away</p>
              <p className="mt-2">{currentProfile.bio}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {currentProfile.interests.map(i => (
                  <span key={i} className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm">{i}</span>
                ))}
              </div>
            </div>
            <div className="flex justify-around p-4 bg-gray-50">
              <button onClick={handlePass} className="w-16 h-16 rounded-full bg-white border-2 border-gray-300 text-2xl shadow hover:bg-gray-100">✕</button>
              <button onClick={handleLike} className="w-16 h-16 rounded-full bg-pink-500 text-white text-2xl shadow hover:bg-pink-600">♥</button>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <h2 className="text-2xl font-bold">No more profiles nearby!</h2>
            <p className="mt-2">Check back later or expand your distance.</p>
            {matches.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold">Your Matches:</h3>
                <ul className="mt-2 space-y-1">
                  {matches.map(m => <li key={m.id}>{m.name} from {m.county}</li>)}
                </ul>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="text-center text-sm text-gray-500 py-4">
        <p>Filters: County • Distance • Age • Tribe • Religion • Interests</p>
        <p className="mt-1">Premium with M-Pesa • Safety reports • Real-time chat coming soon</p>
        <p className="mt-2">Modes: Student • Professional • Church</p>
      </footer>
    </div>
  );
}
