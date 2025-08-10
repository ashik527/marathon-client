
import { useEffect, useState } from 'react';
import axios from 'axios';
import Banner from '../components/Banner';
import MarathonCard from '../components/MarathonCard';
import { Link } from 'react-router-dom';
import Spinner from '../components/Spinner';

const Home = () => {
  const [marathons, setMarathons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/marathons?limit=6`)
      .then(res => setMarathons(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="space-y-12">
      <Banner />

      {/* Section 1: Marathons from DB */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-6 text-green-700">Featured Marathons</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {marathons.map(marathon => (
            <MarathonCard key={marathon._id} marathon={marathon} />
          ))}
        </div>
        <div className="text-center mt-6">
          <Link to="/marathons" className="btn btn-primary">See All Marathons</Link>
        </div>
      </section>

      {/* Section 2: Upcoming Marathons */}
<section className="mt-12">
  <h2 className="text-4xl font-extrabold text-center mb-10 text-green-700 tracking-tight">
    Upcoming Marathons
  </h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {[1, 2, 3, 4, 5, 6].map((_, i) => (
      <div
        key={i}
        className="card bg-gradient-to-br from-green-50 to-green-100 shadow-lg hover:shadow-xl transition-shadow duration-300"
      >
        <div className="card-body">
          <h3 className="text-2xl font-bold text-gray-600">
            Spring Run {i + 1}
          </h3>
          <p className="text-gray-600 mt-1 flex items-center gap-2">
            📍 Dhaka <span className="text-gray-400">|</span> 🗓️ July 2025
          </p>
          <p className="mt-3 text-sm text-gray-700">
            Distance: <span className="font-medium">10K</span> | Reg. Closes:{" "}
            <span className="font-medium">July 10</span>
          </p>
          <div className="card-actions justify-end mt-4">
            <button className="btn btn-sm btn-outline btn-success">
              Register
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>

{/* Extra Section 1: Benefits */}
<section className="mt-16 bg-gradient-to-r from-green-50 to-green-100 p-8 rounded-xl shadow-md">
  <h2 className="text-3xl text-green-700 font-bold mb-6">
    Why Join a Marathon?
  </h2>
  <ul className="space-y-3 text-gray-700">
    <li className="flex items-start gap-3">
      ✅ <span>Improve your fitness and mental health</span>
    </li>
    <li className="flex items-start gap-3">
      ✅ <span>Challenge yourself with competitive goals</span>
    </li>
    <li className="flex items-start gap-3">
      ✅ <span>Support charity and community events</span>
    </li>
  </ul>
</section>

{/* Extra Section 2: Organize Your Own Event */}
<section className="mt-16 bg-gradient-to-r from-green-50 to-green-100 p-8 rounded-xl shadow-md text-center border border-green-300">
  <h2 className="text-3xl text-green-700 font-bold mb-4">
    Want to Organize a Marathon?
  </h2>
  <p className="text-gray-600 max-w-lg mx-auto leading-relaxed">
    Create your own marathon events and manage registrations directly from
    your dashboard. It’s easy and free to get started.
  </p>
  <Link to="/add-marathon" className="btn btn-success mt-6 px-8">
    Create Marathon
  </Link>
</section>

    </div>
  );
};

export default Home;
