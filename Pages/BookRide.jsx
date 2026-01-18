// // // // // // // // // src/Pages/BookRide.jsx
// // // // // // // // import React, { useEffect, useRef, useState } from 'react';
// // // // // // // // import L from 'leaflet';
// // // // // // // // import 'leaflet/dist/leaflet.css';
// // // // // // // // import 'leaflet-routing-machine';
// // // // // // // // import { supabase } from '../lib/supabaseClient';
// // // // // // // // import DashboardHeader from '../Components/DashboardHeader';
// // // // // // // // import "../Styles/BookRide.css";

// // // // // // // // const BookRide = () => {
// // // // // // // //   const mapRef = useRef(null);
// // // // // // // //   const mapInstance = useRef(null);
// // // // // // // //   const routingControlRef = useRef(null);
  
// // // // // // // //   const [userLocation, setUserLocation] = useState([24.8607, 67.0011]); // Default Karachi
// // // // // // // //   const [destination, setDestination] = useState(null);
// // // // // // // //   const [riders, setRiders] = useState([]);
// // // // // // // //   const [selectedRider, setSelectedRider] = useState(null);
// // // // // // // //   const [distance, setDistance] = useState(0);

// // // // // // // //   // 1. Initialize Map once
// // // // // // // //   useEffect(() => {
// // // // // // // //     if (mapInstance.current) return; // Prevent double init

// // // // // // // //     // Create the map
// // // // // // // //     mapInstance.current = L.map(mapRef.current).setView(userLocation, 13);

// // // // // // // //     // Add Tiles
// // // // // // // //     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
// // // // // // // //       attribution: '© OpenStreetMap'
// // // // // // // //     }).addTo(mapInstance.current);

// // // // // // // //     // Get real location
// // // // // // // //     navigator.geolocation.getCurrentPosition(
// // // // // // // //       (pos) => {
// // // // // // // //         const coords = [pos.coords.latitude, pos.coords.longitude];
// // // // // // // //         setUserLocation(coords);
// // // // // // // //         mapInstance.current.setView(coords, 15);
// // // // // // // //         L.marker(coords).addTo(mapInstance.current).bindPopup("You are here").openPopup();
// // // // // // // //       },
// // // // // // // //       () => console.warn("Using default location")
// // // // // // // //     );

// // // // // // // //     // Click listener for destination
// // // // // // // //     mapInstance.current.on('click', (e) => {
// // // // // // // //       setDestination([e.latlng.lat, e.latlng.lng]);
// // // // // // // //     });

// // // // // // // //     // Fetch Riders from Supabase
// // // // // // // //     const getRiders = async () => {
// // // // // // // //       const { data } = await supabase.from('riders').select('*');
// // // // // // // //       if (data) {
// // // // // // // //         setRiders(data);
// // // // // // // //         data.forEach(rider => {
// // // // // // // //           const marker = L.marker([rider.lat, rider.lng], {
// // // // // // // //             icon: L.icon({
// // // // // // // //               iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
// // // // // // // //               iconSize: [25, 41],
// // // // // // // //               iconAnchor: [12, 41]
// // // // // // // //             })
// // // // // // // //           }).addTo(mapInstance.current);
          
// // // // // // // //           marker.on('click', () => {
// // // // // // // //             setSelectedRider(rider);
// // // // // // // //           });
// // // // // // // //         });
// // // // // // // //       }
// // // // // // // //     };
// // // // // // // //     getRiders();

// // // // // // // //     return () => {
// // // // // // // //       mapInstance.current.remove();
// // // // // // // //       mapInstance.current = null;
// // // // // // // //     };
// // // // // // // //   }, []);

// // // // // // // //   // 2. Handle Routing when destination changes
// // // // // // // //   useEffect(() => {
// // // // // // // //     if (!mapInstance.current || !destination) return;

// // // // // // // //     // Remove old route if exists
// // // // // // // //     if (routingControlRef.current) {
// // // // // // // //       mapInstance.current.removeControl(routingControlRef.current);
// // // // // // // //     }

// // // // // // // //     // Add new marker for destination
// // // // // // // //     L.marker(destination, {
// // // // // // // //       icon: L.icon({
// // // // // // // //         iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
// // // // // // // //         iconSize: [25, 41],
// // // // // // // //         iconAnchor: [12, 41]
// // // // // // // //       })
// // // // // // // //     }).addTo(mapInstance.current);

// // // // // // // //     // Create route
// // // // // // // //     routingControlRef.current = L.Routing.control({
// // // // // // // //       waypoints: [
// // // // // // // //         L.latLng(userLocation[0], userLocation[1]),
// // // // // // // //         L.latLng(destination[0], destination[1])
// // // // // // // //       ],
// // // // // // // //       lineOptions: { styles: [{ color: 'black', weight: 6 }] },
// // // // // // // //       addWaypoints: false,
// // // // // // // //       show: false
// // // // // // // //     }).on('routesfound', (e) => {
// // // // // // // //       setDistance(e.routes[0].summary.totalDistance / 1000);
// // // // // // // //     }).addTo(mapInstance.current);

// // // // // // // //   }, [destination]);

// // // // // // // //   return (
// // // // // // // //     <div className="book-ride-page">
// // // // // // // //       <DashboardHeader />
// // // // // // // //       <div className="map-wrapper">
// // // // // // // //         {/* THE ACTUAL MAP DIV */}
// // // // // // // //         <div ref={mapRef} style={{ height: '100%', width: '100%' }} />

// // // // // // // //         <div className="ride-overlay">
// // // // // // // //           {!destination ? (
// // // // // // // //             <div className="instruction-box">📍 Click on map to set drop-off</div>
// // // // // // // //           ) : selectedRider ? (
// // // // // // // //             <div className="rider-card">
// // // // // // // //               <h3>{selectedRider.name}</h3>
// // // // // // // //               <p>Rating: ⭐ {selectedRider.rating}</p>
// // // // // // // //               <p>Distance: {distance.toFixed(2)} km</p>
// // // // // // // //               <p>Fare: Rs. {Math.round(selectedRider.price_per_km * distance + 50)}</p>
// // // // // // // //               <button className="book-btn" onClick={() => alert("Requesting " + selectedRider.name)}>
// // // // // // // //                 Confirm Ride
// // // // // // // //               </button>
// // // // // // // //             </div>
// // // // // // // //           ) : (
// // // // // // // //             <div className="instruction-box">Distance: {distance.toFixed(1)}km. Click a Green Rider!</div>
// // // // // // // //           )}
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default BookRide;

// // // // // // // import React, { useEffect, useRef, useState } from 'react';
// // // // // // // import L from 'leaflet';
// // // // // // // import 'leaflet/dist/leaflet.css';
// // // // // // // import 'leaflet-routing-machine';
// // // // // // // import { supabase } from '../lib/supabaseClient';
// // // // // // // import DashboardHeader from '../Components/DashboardHeader';
// // // // // // // import "../Styles/BookRide.css";

// // // // // // // const BookRide = () => {
// // // // // // //   const mapRef = useRef(null);
// // // // // // //   const mapInstance = useRef(null);
// // // // // // //   const routingControlRef = useRef(null);
// // // // // // //   const pickupMarkerRef = useRef(null);
// // // // // // //   const dropoffMarkerRef = useRef(null);
  
// // // // // // //   const [pickup, setPickup] = useState({ name: "Current Location", coords: [24.8607, 67.0011] });
// // // // // // //   const [dropoff, setDropoff] = useState(null);
// // // // // // //   const [riders, setRiders] = useState([]);
// // // // // // //   const [selectedRider, setSelectedRider] = useState(null);
// // // // // // //   const [distance, setDistance] = useState(0);

// // // // // // //   // Search States
// // // // // // //   const [searchFrom, setSearchFrom] = useState("");
// // // // // // //   const [searchTo, setSearchTo] = useState("");
// // // // // // //   const [suggestions, setSuggestions] = useState([]);
// // // // // // //   const [activeInput, setActiveInput] = useState(null); // 'from' or 'to'

// // // // // // //   // 1. Initialize Map
// // // // // // //   useEffect(() => {
// // // // // // //     if (mapInstance.current) return;
// // // // // // //     mapInstance.current = L.map(mapRef.current).setView(pickup.coords, 13);
// // // // // // //     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(mapInstance.current);

// // // // // // //     // Initial Pickup Marker
// // // // // // //     pickupMarkerRef.current = L.marker(pickup.coords).addTo(mapInstance.current).bindPopup("Pickup");

// // // // // // //     // Fetch Riders
// // // // // // //     const getRiders = async () => {
// // // // // // //       const { data } = await supabase.from('riders').select('*');
// // // // // // //       if (data) {
// // // // // // //         setRiders(data);
// // // // // // //         data.forEach(rider => {
// // // // // // //           L.marker([rider.lat, rider.lng], {
// // // // // // //             icon: L.icon({
// // // // // // //               iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
// // // // // // //               iconSize: [25, 41]
// // // // // // //             })
// // // // // // //           }).addTo(mapInstance.current).on('click', () => setSelectedRider(rider));
// // // // // // //         });
// // // // // // //       }
// // // // // // //     };
// // // // // // //     getRiders();

// // // // // // //     // Browser Geolocation
// // // // // // //     navigator.geolocation.getCurrentPosition((pos) => {
// // // // // // //       const coords = [pos.coords.latitude, pos.coords.longitude];
// // // // // // //       setPickup({ name: "My Location", coords });
// // // // // // //       updateMarker('pickup', coords);
// // // // // // //     });
// // // // // // //   }, []);

// // // // // // //   // 2. Fetch Live Suggestions from OpenStreetMap (Nominatim)
// // // // // // //   const fetchSuggestions = async (query, type) => {
// // // // // // //     if (query.length < 3) return;
// // // // // // //     setActiveInput(type);
// // // // // // //     const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${query}&limit=5`);
// // // // // // //     const data = await response.json();
// // // // // // //     setSuggestions(data);
// // // // // // //   };

// // // // // // //   // 3. Handle Selection from Suggestions
// // // // // // //   const handleSelect = (place) => {
// // // // // // //     const coords = [parseFloat(place.lat), parseFloat(place.lon)];
// // // // // // //     if (activeInput === 'from') {
// // // // // // //       setPickup({ name: place.display_name, coords });
// // // // // // //       setSearchFrom(place.display_name);
// // // // // // //       updateMarker('pickup', coords);
// // // // // // //     } else {
// // // // // // //       setDropoff({ name: place.display_name, coords });
// // // // // // //       setSearchTo(place.display_name);
// // // // // // //       updateMarker('dropoff', coords);
// // // // // // //     }
// // // // // // //     setSuggestions([]);
// // // // // // //     mapInstance.current.flyTo(coords, 15);
// // // // // // //   };

// // // // // // //   // 4. Update Markers and Routing
// // // // // // //   const updateMarker = (type, coords) => {
// // // // // // //     if (type === 'pickup') {
// // // // // // //       if (pickupMarkerRef.current) pickupMarkerRef.current.setLatLng(coords);
// // // // // // //       else pickupMarkerRef.current = L.marker(coords).addTo(mapInstance.current);
// // // // // // //     } else {
// // // // // // //       if (dropoffMarkerRef.current) dropoffMarkerRef.current.setLatLng(coords);
// // // // // // //       else dropoffMarkerRef.current = L.marker(coords, {
// // // // // // //         icon: L.icon({ iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png', iconSize: [25, 41] })
// // // // // // //       }).addTo(mapInstance.current);
// // // // // // //     }
// // // // // // //     drawRoute();
// // // // // // //   };

// // // // // // //   const drawRoute = () => {
// // // // // // //     if (!pickup || !dropoff) return;
// // // // // // //     if (routingControlRef.current) mapInstance.current.removeControl(routingControlRef.current);

// // // // // // //     routingControlRef.current = L.Routing.control({
// // // // // // //       waypoints: [L.latLng(pickup.coords), L.latLng(dropoff.coords)],
// // // // // // //       lineOptions: { styles: [{ color: '#000', weight: 5 }] },
// // // // // // //       show: false,
// // // // // // //       addWaypoints: false
// // // // // // //     }).on('routesfound', (e) => setDistance(e.routes[0].summary.totalDistance / 1000)).addTo(mapInstance.current);
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <div className="book-ride-page">
// // // // // // //       <DashboardHeader />
      
// // // // // // //       {/* Search Container */}
// // // // // // //       <div className="search-container">
// // // // // // //         <div className="search-box">
// // // // // // //           <div className="input-group">
// // // // // // //             <span className="dot pickup-dot"></span>
// // // // // // //             <input 
// // // // // // //               type="text" 
// // // // // // //               placeholder="From: Pickup location" 
// // // // // // //               value={searchFrom}
// // // // // // //               onChange={(e) => { setSearchFrom(e.target.value); fetchSuggestions(e.target.value, 'from'); }}
// // // // // // //             />
// // // // // // //           </div>
// // // // // // //           <div className="divider"></div>
// // // // // // //           <div className="input-group">
// // // // // // //             <span className="dot dropoff-dot"></span>
// // // // // // //             <input 
// // // // // // //               type="text" 
// // // // // // //               placeholder="To: Destination" 
// // // // // // //               value={searchTo}
// // // // // // //               onChange={(e) => { setSearchTo(e.target.value); fetchSuggestions(e.target.value, 'to'); }}
// // // // // // //             />
// // // // // // //           </div>
// // // // // // //         </div>

// // // // // // //         {/* Suggestions List */}
// // // // // // //         {suggestions.length > 0 && (
// // // // // // //           <div className="suggestions-list">
// // // // // // //             {suggestions.map((s, idx) => (
// // // // // // //               <div key={idx} className="suggestion-item" onClick={() => handleSelect(s)}>
// // // // // // //                 <span className="icon">📍</span>
// // // // // // //                 <span className="text">{s.display_name}</span>
// // // // // // //               </div>
// // // // // // //             ))}
// // // // // // //           </div>
// // // // // // //         )}
// // // // // // //       </div>

// // // // // // //       <div className="map-wrapper">
// // // // // // //         <div ref={mapRef} style={{ height: '100%', width: '100%' }} />

// // // // // // //         <div className="ride-overlay">
// // // // // // //           {dropoff && selectedRider ? (
// // // // // // //             <div className="rider-card">
// // // // // // //               <h3>{selectedRider.name}</h3>
// // // // // // //               <p>Distance: {distance.toFixed(2)} km</p>
// // // // // // //               <p className="fare">Rs. {Math.round(selectedRider.price_per_km * distance + 50)}</p>
// // // // // // //               <button className="book-btn" onClick={() => alert("Booking confirmed!")}>Confirm Booking</button>
// // // // // // //             </div>
// // // // // // //           ) : (
// // // // // // //             <div className="instruction-box">
// // // // // // //               {!dropoff ? "Enter destination to start" : "Select a green rider on map"}
// // // // // // //             </div>
// // // // // // //           )}
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default BookRide;

// // // // // // import React, { useEffect, useRef, useState } from 'react';
// // // // // // import L from 'leaflet';
// // // // // // import 'leaflet/dist/leaflet.css';
// // // // // // import 'leaflet-routing-machine';
// // // // // // import { supabase } from '../lib/supabaseClient';
// // // // // // import DashboardHeader from '../Components/DashboardHeader';
// // // // // // import "../Styles/BookRide.css";

// // // // // // const BookRide = () => {
// // // // // //   const mapRef = useRef(null);
// // // // // //   const mapInstance = useRef(null);
// // // // // //   const routingControlRef = useRef(null);
// // // // // //   const pickupMarkerRef = useRef(null);
// // // // // //   const dropoffMarkerRef = useRef(null);
  
// // // // // //   // Default to Karachi if GPS fails
// // // // // //   const [pickup, setPickup] = useState({ name: "Locating...", coords: [24.8607, 67.0011] });
// // // // // //   const [dropoff, setDropoff] = useState(null);
// // // // // //   const [riders, setRiders] = useState([]);
// // // // // //   const [selectedRider, setSelectedRider] = useState(null);
// // // // // //   const [distance, setDistance] = useState(0);

// // // // // //   // Search States
// // // // // //   const [searchFrom, setSearchFrom] = useState("");
// // // // // //   const [searchTo, setSearchTo] = useState("");
// // // // // //   const [suggestions, setSuggestions] = useState([]);
// // // // // //   const [activeInput, setActiveInput] = useState(null);

// // // // // //   // --- 1. NEW: Locate User Function ---
// // // // // //   const locateUser = (shouldFly = true) => {
// // // // // //     if (!navigator.geolocation) {
// // // // // //       alert("Geolocation is not supported by your browser");
// // // // // //       return;
// // // // // //     }

// // // // // //     navigator.geolocation.getCurrentPosition(
// // // // // //       (pos) => {
// // // // // //         const coords = [pos.coords.latitude, pos.coords.longitude];
// // // // // //         setPickup({ name: "Current Location", coords });
// // // // // //         setSearchFrom("My Current Location");
        
// // // // // //         // Update Marker on Map
// // // // // //         if (pickupMarkerRef.current) {
// // // // // //           pickupMarkerRef.current.setLatLng(coords);
// // // // // //         } else if (mapInstance.current) {
// // // // // //           pickupMarkerRef.current = L.marker(coords).addTo(mapInstance.current).bindPopup("Pickup");
// // // // // //         }

// // // // // //         if (shouldFly && mapInstance.current) {
// // // // // //           mapInstance.current.flyTo(coords, 16);
// // // // // //         }
// // // // // //         drawRoute();
// // // // // //       },
// // // // // //       (err) => {
// // // // // //         console.warn("Location Error:", err.message);
// // // // // //         alert("Could not get your live location. Please check browser permissions.");
// // // // // //       },
// // // // // //       { enableHighAccuracy: true, timeout: 10000 }
// // // // // //     );
// // // // // //   };

// // // // // //   // 2. Initialize Map
// // // // // //   useEffect(() => {
// // // // // //     if (mapInstance.current) return;

// // // // // //     mapInstance.current = L.map(mapRef.current).setView(pickup.coords, 13);
// // // // // //     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(mapInstance.current);

// // // // // //     // Add initial marker
// // // // // //     pickupMarkerRef.current = L.marker(pickup.coords).addTo(mapInstance.current);

// // // // // //     // Fetch Riders
// // // // // //     const getRiders = async () => {
// // // // // //       const { data } = await supabase.from('riders').select('*');
// // // // // //       if (data) {
// // // // // //         setRiders(data);
// // // // // //         data.forEach(rider => {
// // // // // //           L.marker([rider.lat, rider.lng], {
// // // // // //             icon: L.icon({
// // // // // //               iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
// // // // // //               iconSize: [25, 41]
// // // // // //             })
// // // // // //           }).addTo(mapInstance.current).on('click', () => {
// // // // // //               if(!dropoff) alert("Please select a destination first!");
// // // // // //               else setSelectedRider(rider);
// // // // // //           });
// // // // // //         });
// // // // // //       }
// // // // // //     };
// // // // // //     getRiders();

// // // // // //     // Trigger auto-locate on load
// // // // // //     locateUser(true);
// // // // // //   }, []);

// // // // // //   // 3. Search & Suggestions Logic (Remains same)
// // // // // //   const fetchSuggestions = async (query, type) => {
// // // // // //     if (query.length < 3) { setSuggestions([]); return; }
// // // // // //     setActiveInput(type);
// // // // // //     try {
// // // // // //       const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${query}&limit=5`);
// // // // // //       const data = await response.json();
// // // // // //       setSuggestions(data);
// // // // // //     } catch (e) { console.error("Search error", e); }
// // // // // //   };

// // // // // //   const handleSelect = (place) => {
// // // // // //     const coords = [parseFloat(place.lat), parseFloat(place.lon)];
// // // // // //     if (activeInput === 'from') {
// // // // // //       setPickup({ name: place.display_name, coords });
// // // // // //       setSearchFrom(place.display_name);
// // // // // //       if (pickupMarkerRef.current) pickupMarkerRef.current.setLatLng(coords);
// // // // // //     } else {
// // // // // //       setDropoff({ name: place.display_name, coords });
// // // // // //       setSearchTo(place.display_name);
// // // // // //       if (dropoffMarkerRef.current) dropoffMarkerRef.current.setLatLng(coords);
// // // // // //       else {
// // // // // //         dropoffMarkerRef.current = L.marker(coords, {
// // // // // //           icon: L.icon({ iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png', iconSize: [25, 41] })
// // // // // //         }).addTo(mapInstance.current);
// // // // // //       }
// // // // // //     }
// // // // // //     setSuggestions([]);
// // // // // //     mapInstance.current.flyTo(coords, 15);
// // // // // //     drawRoute();
// // // // // //   };

// // // // // //   const drawRoute = () => {
// // // // // //     if (!pickup.coords || !dropoff?.coords) return;
// // // // // //     if (routingControlRef.current) mapInstance.current.removeControl(routingControlRef.current);

// // // // // //     routingControlRef.current = L.Routing.control({
// // // // // //       waypoints: [L.latLng(pickup.coords), L.latLng(dropoff.coords)],
// // // // // //       lineOptions: { styles: [{ color: '#000', weight: 5 }] },
// // // // // //       show: false,
// // // // // //       addWaypoints: false
// // // // // //     }).on('routesfound', (e) => setDistance(e.routes[0].summary.totalDistance / 1000)).addTo(mapInstance.current);
// // // // // //   };

// // // // // //   return (
// // // // // //     <div className="book-ride-page">
// // // // // //       <DashboardHeader />
      
// // // // // //       {/* Search Overlay */}
// // // // // //       <div className="search-container">
// // // // // //         <div className="search-box">
// // // // // //           <div className="input-group">
// // // // // //             <span className="dot pickup-dot"></span>
// // // // // //             <input 
// // // // // //               type="text" 
// // // // // //               placeholder="Pick-up from?" 
// // // // // //               value={searchFrom}
// // // // // //               onChange={(e) => { setSearchFrom(e.target.value); fetchSuggestions(e.target.value, 'from'); }}
// // // // // //             />
// // // // // //           </div>
// // // // // //           <div className="divider"></div>
// // // // // //           <div className="input-group">
// // // // // //             <span className="dot dropoff-dot"></span>
// // // // // //             <input 
// // // // // //               type="text" 
// // // // // //               placeholder="Where to?" 
// // // // // //               value={searchTo}
// // // // // //               onChange={(e) => { setSearchTo(e.target.value); fetchSuggestions(e.target.value, 'to'); }}
// // // // // //             />
// // // // // //           </div>
// // // // // //         </div>

// // // // // //         {suggestions.length > 0 && (
// // // // // //           <div className="suggestions-list">
// // // // // //             {suggestions.map((s, idx) => (
// // // // // //               <div key={idx} className="suggestion-item" onClick={() => handleSelect(s)}>
// // // // // //                 <span className="icon">📍</span>
// // // // // //                 <div className="suggestion-text">
// // // // // //                     <p className="main-name">{s.display_name.split(',')[0]}</p>
// // // // // //                     <p className="sub-name">{s.display_name}</p>
// // // // // //                 </div>
// // // // // //               </div>
// // // // // //             ))}
// // // // // //           </div>
// // // // // //         )}
// // // // // //       </div>

// // // // // //       <div className="map-wrapper">
// // // // // //         <div ref={mapRef} style={{ height: '100%', width: '100%' }} />

// // // // // //         {/* --- RECENTER BUTTON --- */}
// // // // // //         <button className="recenter-btn" onClick={() => locateUser(true)} title="My Location">
// // // // // //           🎯
// // // // // //         </button>

// // // // // //         <div className="ride-overlay">
// // // // // //           {dropoff && selectedRider ? (
// // // // // //             <div className="rider-card">
// // // // // //               <div className="rider-info">
// // // // // //                 <h3>{selectedRider.name}</h3>
// // // // // //                 <p>⭐ {selectedRider.rating} • {selectedRider.vehicle_model}</p>
// // // // // //               </div>
// // // // // //               <div className="pricing">
// // // // // //                 <span className="dist">{distance.toFixed(1)} km</span>
// // // // // //                 <span className="price">Rs. {Math.round(selectedRider.price_per_km * distance + 50)}</span>
// // // // // //               </div>
// // // // // //               <button className="book-btn" onClick={() => alert("Booking Sent to Rider!")}>
// // // // // //                 Confirm Ride
// // // // // //               </button>
// // // // // //             </div>
// // // // // //           ) : (
// // // // // //             <div className="instruction-box">
// // // // // //               {!dropoff ? "Enter destination above 👆" : "Tap a green rider on map 🏍️"}
// // // // // //             </div>
// // // // // //           )}
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default BookRide;
// // // // // import React, { useEffect, useRef, useState } from 'react';
// // // // // import L from 'leaflet';
// // // // // import 'leaflet/dist/leaflet.css';
// // // // // import 'leaflet-routing-machine';
// // // // // import { supabase } from '../lib/supabaseClient';
// // // // // import DashboardHeader from '../Components/DashboardHeader';
// // // // // import "../Styles/BookRide.css";

// // // // // const BookRide = () => {
// // // // //   const mapRef = useRef(null);
// // // // //   const mapInstance = useRef(null);
// // // // //   const routingControlRef = useRef(null);
// // // // //   const pickupMarkerRef = useRef(null);
// // // // //   const dropoffMarkerRef = useRef(null);
  
// // // // //   // Default centered on Sukkur
// // // // //   const [pickup, setPickup] = useState({ name: "Locating...", coords: [27.7244, 68.8228] });
// // // // //   const [dropoff, setDropoff] = useState(null);
// // // // //   const [riders, setRiders] = useState([]);
// // // // //   const [selectedRider, setSelectedRider] = useState(null);
// // // // //   const [distance, setDistance] = useState(0);

// // // // //   // Search UI States
// // // // //   const [searchFrom, setSearchFrom] = useState("");
// // // // //   const [searchTo, setSearchTo] = useState("");
// // // // //   const [suggestions, setSuggestions] = useState([]);
// // // // //   const [activeInput, setActiveInput] = useState(null);

// // // // //   // --- 1. Locate User Function ---
// // // // //   const locateUser = (shouldFly = true) => {
// // // // //     if (!navigator.geolocation) {
// // // // //       alert("Geolocation is not supported");
// // // // //       return;
// // // // //     }

// // // // //     navigator.geolocation.getCurrentPosition(
// // // // //       (pos) => {
// // // // //         const coords = [pos.coords.latitude, pos.coords.longitude];
// // // // //         setPickup({ name: "Current Location", coords });
// // // // //         setSearchFrom("My Current Location");
        
// // // // //         if (pickupMarkerRef.current) {
// // // // //           pickupMarkerRef.current.setLatLng(coords);
// // // // //         } else if (mapInstance.current) {
// // // // //           pickupMarkerRef.current = L.marker(coords).addTo(mapInstance.current).bindPopup("Pickup");
// // // // //         }

// // // // //         if (shouldFly && mapInstance.current) {
// // // // //           mapInstance.current.flyTo(coords, 16);
// // // // //         }
// // // // //         if(dropoff) drawRoute();
// // // // //       },
// // // // //       (err) => {
// // // // //         console.warn("GPS Access Denied");
// // // // //         setSearchFrom("Sukkur (Default)");
// // // // //       },
// // // // //       { enableHighAccuracy: true, timeout: 10000 }
// // // // //     );
// // // // //   };

// // // // //   // --- 2. Map & Rider Initialization ---
// // // // //   useEffect(() => {
// // // // //     if (mapInstance.current) return;

// // // // //     mapInstance.current = L.map(mapRef.current).setView([27.7244, 68.8228], 14);
// // // // //     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(mapInstance.current);

// // // // //     // Initial Marker
// // // // //     pickupMarkerRef.current = L.marker([27.7244, 68.8228]).addTo(mapInstance.current);

// // // // //     // Fetch Sukkur Riders from Supabase
// // // // //     const getRiders = async () => {
// // // // //       const { data } = await supabase.from('riders').select('*');
// // // // //       if (data) {
// // // // //         setRiders(data);
// // // // //         data.forEach(rider => {
// // // // //           L.marker([rider.lat, rider.lng], {
// // // // //             icon: L.icon({
// // // // //               iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
// // // // //               iconSize: [25, 41],
// // // // //               iconAnchor: [12, 41]
// // // // //             })
// // // // //           }).addTo(mapInstance.current).on('click', () => {
// // // // //               if(!dropoff) alert("Please enter a destination first!");
// // // // //               else setSelectedRider(rider);
// // // // //           });
// // // // //         });
// // // // //       }
// // // // //     };
// // // // //     getRiders();
// // // // //     locateUser(true);
// // // // //   }, []);

// // // // //   // --- 3. Search & Suggestions Logic ---
// // // // //   const handleInputFocus = (type) => {
// // // // //     setActiveInput(type);
// // // // //     if (type === 'from') {
// // // // //       // Show "Current Location" as the first suggestion instantly
// // // // //       setSuggestions([{ isCurrentLocation: true, display_name: "Use My Current Location" }]);
// // // // //     }
// // // // //   };

// // // // //   const fetchSuggestions = async (query, type) => {
// // // // //     if (query.length < 3) return;
// // // // //     try {
// // // // //       const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${query}&limit=5`);
// // // // //       const data = await response.json();
      
// // // // //       if (type === 'from') {
// // // // //         setSuggestions([{ isCurrentLocation: true, display_name: "Use My Current Location" }, ...data]);
// // // // //       } else {
// // // // //         setSuggestions(data);
// // // // //       }
// // // // //     } catch (e) { console.error("Search failed", e); }
// // // // //   };

// // // // //   const handleSelect = (place) => {
// // // // //     if (place.isCurrentLocation) {
// // // // //       locateUser(true);
// // // // //       setSuggestions([]);
// // // // //       return;
// // // // //     }

// // // // //     const coords = [parseFloat(place.lat), parseFloat(place.lon)];
// // // // //     const shortName = place.display_name.split(',')[0];

// // // // //     if (activeInput === 'from') {
// // // // //       setPickup({ name: place.display_name, coords });
// // // // //       setSearchFrom(shortName);
// // // // //       if (pickupMarkerRef.current) pickupMarkerRef.current.setLatLng(coords);
// // // // //     } else {
// // // // //       setDropoff({ name: place.display_name, coords });
// // // // //       setSearchTo(shortName);
// // // // //       if (dropoffMarkerRef.current) dropoffMarkerRef.current.setLatLng(coords);
// // // // //       else {
// // // // //         dropoffMarkerRef.current = L.marker(coords, {
// // // // //           icon: L.icon({ 
// // // // //             iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png', 
// // // // //             iconSize: [25, 41],
// // // // //             iconAnchor: [12, 41]
// // // // //           })
// // // // //         }).addTo(mapInstance.current);
// // // // //       }
// // // // //     }
// // // // //     setSuggestions([]);
// // // // //     mapInstance.current.flyTo(coords, 15);
// // // // //     drawRoute(coords, activeInput);
// // // // //   };

// // // // //   // --- 4. Routing ---
// // // // //   const drawRoute = (newCoords, type) => {
// // // // //     // Determine the two points
// // // // //     const p1 = type === 'from' ? newCoords : pickup.coords;
// // // // //     const p2 = type === 'to' ? newCoords : (dropoff ? dropoff.coords : null);

// // // // //     if (!p1 || !p2) return;

// // // // //     if (routingControlRef.current) mapInstance.current.removeControl(routingControlRef.current);

// // // // //     routingControlRef.current = L.Routing.control({
// // // // //       waypoints: [L.latLng(p1), L.latLng(p2)],
// // // // //       lineOptions: { styles: [{ color: '#000', weight: 5 }] },
// // // // //       show: false,
// // // // //       addWaypoints: false,
// // // // //       createMarker: () => null // Hide default routing markers
// // // // //     }).on('routesfound', (e) => {
// // // // //       setDistance(e.routes[0].summary.totalDistance / 1000);
// // // // //     }).addTo(mapInstance.current);
// // // // //   };

// // // // //   return (
// // // // //     <div className="book-ride-page">
// // // // //       <DashboardHeader />
      
// // // // //       {/* Search UI */}
// // // // //       <div className="search-container">
// // // // //         <div className="search-box">
// // // // //           <div className="input-group">
// // // // //             <span className="dot pickup-dot"></span>
// // // // //             <input 
// // // // //               type="text" 
// // // // //               placeholder="Pick-up location" 
// // // // //               value={searchFrom}
// // // // //               onFocus={() => handleInputFocus('from')}
// // // // //               onChange={(e) => { setSearchFrom(e.target.value); fetchSuggestions(e.target.value, 'from'); }}
// // // // //             />
// // // // //           </div>
// // // // //           <div className="divider"></div>
// // // // //           <div className="input-group">
// // // // //             <span className="dot dropoff-dot"></span>
// // // // //             <input 
// // // // //               type="text" 
// // // // //               placeholder="Where to?" 
// // // // //               value={searchTo}
// // // // //               onFocus={() => handleInputFocus('to')}
// // // // //               onChange={(e) => { setSearchTo(e.target.value); fetchSuggestions(e.target.value, 'to'); }}
// // // // //             />
// // // // //           </div>
// // // // //         </div>

// // // // //         {suggestions.length > 0 && (
// // // // //           <div className="suggestions-list">
// // // // //             {suggestions.map((s, idx) => (
// // // // //               <div key={idx} className="suggestion-item" onClick={() => handleSelect(s)}>
// // // // //                 <span className="icon">{s.isCurrentLocation ? "🎯" : "📍"}</span>
// // // // //                 <div className="suggestion-text">
// // // // //                     <p className="main-name" style={{ color: s.isCurrentLocation ? '#3b82f6' : '#111' }}>
// // // // //                         {s.isCurrentLocation ? "Current Location" : s.display_name.split(',')[0]}
// // // // //                     </p>
// // // // //                     {!s.isCurrentLocation && <p className="sub-name">{s.display_name}</p>}
// // // // //                 </div>
// // // // //               </div>
// // // // //             ))}
// // // // //           </div>
// // // // //         )}
// // // // //       </div>

// // // // //       <div className="map-wrapper">
// // // // //         <div ref={mapRef} style={{ height: '100%', width: '100%' }} />

// // // // //         {/* RECENTER BUTTON */}
// // // // //         <button className="recenter-btn" onClick={() => locateUser(true)}>
// // // // //           🎯
// // // // //         </button>

// // // // //         {/* BOTTOM RIDE OVERLAY */}
// // // // //         <div className="ride-overlay">
// // // // //           {dropoff && selectedRider ? (
// // // // //             <div className="rider-card">
// // // // //               <div className="rider-info">
// // // // //                 <h3>{selectedRider.name}</h3>
// // // // //                 <p>⭐ {selectedRider.rating} • {selectedRider.vehicle_model}</p>
// // // // //               </div>
// // // // //               <div className="pricing">
// // // // //                 <span className="dist">{distance.toFixed(1)} km away</span>
// // // // //                 <span className="price">Rs. {Math.round(selectedRider.price_per_km * distance + 50)}</span>
// // // // //               </div>
// // // // //               <button className="book-btn" onClick={() => alert("Searching for Rider...")}>
// // // // //                 Book Ride
// // // // //               </button>
// // // // //             </div>
// // // // //           ) : (
// // // // //             <div className="instruction-box">
// // // // //               {!dropoff ? "Enter your destination above" : "Select a green rider on the map"}
// // // // //             </div>
// // // // //           )}
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default BookRide;
// // // // import React, { useEffect, useRef, useState } from 'react';
// // // // import L from 'leaflet';
// // // // import 'leaflet/dist/leaflet.css';
// // // // import 'leaflet-routing-machine';
// // // // import { supabase } from '../lib/supabaseClient';
// // // // import DashboardHeader from '../Components/DashboardHeader';
// // // // import "../Styles/BookRide.css";

// // // // // Fix for Forbidden/Missing Icons
// // // // const iconGreen = 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png';
// // // // const iconRed = 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png';
// // // // const iconBlue = 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png';
// // // // const shadowUrl = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png';

// // // // const BookRide = () => {
// // // //   const mapRef = useRef(null);
// // // //   const mapInstance = useRef(null);
// // // //   const routingControlRef = useRef(null);
// // // //   const pickupMarkerRef = useRef(null);
// // // //   const dropoffMarkerRef = useRef(null);
  
// // // //   // States
// // // //   const [pickup, setPickup] = useState({ name: "", coords: [27.7244, 68.8228] });
// // // //   const [dropoff, setDropoff] = useState(null);
// // // //   const [selectedRider, setSelectedRider] = useState(null);
// // // //   const [distance, setDistance] = useState(0);
// // // //   const [bookingStatus, setBookingStatus] = useState('idle'); // idle, confirmed
// // // //   const [arrivalTime, setArrivalTime] = useState(null);

// // // //   // Search UI
// // // //   const [searchFrom, setSearchFrom] = useState("");
// // // //   const [searchTo, setSearchTo] = useState("");
// // // //   const [suggestions, setSuggestions] = useState([]);
// // // //   const [activeInput, setActiveInput] = useState(null);

// // // //   // Use a Ref for dropoff to solve the "Stale Closure" problem with Leaflet markers
// // // //   const dropoffRef = useRef(null);
// // // //   useEffect(() => { dropoffRef.current = dropoff; }, [dropoff]);

// // // //   // --- 1. Map Initialization ---
// // // //   useEffect(() => {
// // // //     if (mapInstance.current) return;

// // // //     mapInstance.current = L.map(mapRef.current).setView([27.7244, 68.8228], 14);
// // // //     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(mapInstance.current);

// // // //     pickupMarkerRef.current = L.marker([27.7244, 68.8228], {
// // // //       icon: L.icon({ iconUrl: iconBlue, shadowUrl, iconSize: [25, 41], iconAnchor: [12, 41] })
// // // //     }).addTo(mapInstance.current).bindPopup("Pickup");

// // // //     fetchRiders();
// // // //     locateUser(false);
// // // //   }, []);

// // // //   const fetchRiders = async () => {
// // // //     const { data } = await supabase.from('riders').select('*');
// // // //     if (data) {
// // // //       data.forEach(rider => {
// // // //         const marker = L.marker([rider.lat, rider.lng], {
// // // //           icon: L.icon({ iconUrl: iconGreen, shadowUrl, iconSize: [25, 41], iconAnchor: [12, 41] })
// // // //         }).addTo(mapInstance.current);

// // // //         marker.on('click', () => {
// // // //           // Use the Ref here so it always knows the latest dropoff value
// // // //           if (!dropoffRef.current) {
// // // //             alert("Please select a destination first!");
// // // //           } else {
// // // //             setSelectedRider(rider);
// // // //             setBookingStatus('selecting');
// // // //           }
// // // //         });
// // // //       });
// // // //     }
// // // //   };

// // // //   const locateUser = (shouldFly = true) => {
// // // //     navigator.geolocation.getCurrentPosition((pos) => {
// // // //       const coords = [pos.coords.latitude, pos.coords.longitude];
// // // //       setPickup({ name: "My Current Location", coords });
// // // //       setSearchFrom("My Location");
// // // //       if (pickupMarkerRef.current) pickupMarkerRef.current.setLatLng(coords);
// // // //       if (shouldFly) mapInstance.current.flyTo(coords, 15);
// // // //     }, () => console.warn("GPS Denied"));
// // // //   };

// // // //   // --- 2. Search Logic (with Debounce-like check) ---
// // // //   const fetchSuggestions = async (query, type) => {
// // // //     if (query.length < 3 || query === "My Location") return;
// // // //     try {
// // // //       const resp = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${query}&limit=5`);
// // // //       if (resp.ok) {
// // // //         const data = await resp.json();
// // // //         setSuggestions(type === 'from' ? [{ isCurrentLocation: true, display_name: "Use My Current Location" }, ...data] : data);
// // // //       }
// // // //     } catch (e) { console.error("Search limit hit"); }
// // // //   };

// // // //   const handleSelect = (place) => {
// // // //     if (place.isCurrentLocation) {
// // // //       locateUser(true);
// // // //       setSuggestions([]);
// // // //       return;
// // // //     }
// // // //     const coords = [parseFloat(place.lat), parseFloat(place.lon)];
// // // //     const shortName = place.display_name.split(',')[0];

// // // //     if (activeInput === 'from') {
// // // //       setPickup({ name: place.display_name, coords });
// // // //       setSearchFrom(shortName);
// // // //       pickupMarkerRef.current.setLatLng(coords);
// // // //     } else {
// // // //       setDropoff({ name: place.display_name, coords });
// // // //       setSearchTo(shortName);
// // // //       if (dropoffMarkerRef.current) dropoffMarkerRef.current.setLatLng(coords);
// // // //       else dropoffMarkerRef.current = L.marker(coords, {
// // // //         icon: L.icon({ iconUrl: iconRed, shadowUrl, iconSize: [25, 41], iconAnchor: [12, 41] })
// // // //       }).addTo(mapInstance.current);
// // // //     }
// // // //     setSuggestions([]);
// // // //     mapInstance.current.flyTo(coords, 14);
// // // //     drawRoute(coords, activeInput);
// // // //   };

// // // //   const drawRoute = (targetCoords, type) => {
// // // //     const p1 = type === 'from' ? targetCoords : pickup.coords;
// // // //     const p2 = type === 'to' ? targetCoords : (dropoffRef.current?.coords);
// // // //     if (!p1 || !p2) return;

// // // //     if (routingControlRef.current) mapInstance.current.removeControl(routingControlRef.current);
// // // //     routingControlRef.current = L.Routing.control({
// // // //       waypoints: [L.latLng(p1), L.latLng(p2)],
// // // //       lineOptions: { styles: [{ color: '#000', weight: 5 }] },
// // // //       show: false, addWaypoints: false, createMarker: () => null
// // // //     }).on('routesfound', (e) => setDistance(e.routes[0].summary.totalDistance / 1000))
// // // //       .addTo(mapInstance.current);
// // // //   };

// // // //   // --- 3. Booking Workflow Functions ---
// // // //   const handleAccept = () => {
// // // //     setBookingStatus('confirmed');
// // // //     setArrivalTime(Math.floor(Math.random() * 8) + 2); // Random 2-10 mins
// // // //     // Zoom to show both rider and user
// // // //     mapInstance.current.flyTo(selectedRider ? [selectedRider.lat, selectedRider.lng] : pickup.coords, 16);
// // // //   };

// // // //   const handleDeny = () => {
// // // //     setSelectedRider(null);
// // // //     setBookingStatus('idle');
// // // //   };

// // // //   return (
// // // //     <div className="book-ride-page">
// // // //       <DashboardHeader />
      
// // // //       {bookingStatus !== 'confirmed' && (
// // // //         <div className="search-container">
// // // //           <div className="search-box">
// // // //             <input placeholder="From" value={searchFrom} onFocus={() => setActiveInput('from')} 
// // // //               onChange={(e) => { setSearchFrom(e.target.value); fetchSuggestions(e.target.value, 'from'); }} />
// // // //             <div className="divider" />
// // // //             <input placeholder="To" value={searchTo} onFocus={() => setActiveInput('to')} 
// // // //               onChange={(e) => { setSearchTo(e.target.value); fetchSuggestions(e.target.value, 'to'); }} />
// // // //           </div>
// // // //           {suggestions.length > 0 && (
// // // //             <div className="suggestions-list">
// // // //               {suggestions.map((s, i) => (
// // // //                 <div key={i} className="suggestion-item" onClick={() => handleSelect(s)}>
// // // //                   {s.isCurrentLocation ? "🎯" : "📍"} {s.display_name}
// // // //                 </div>
// // // //               ))}
// // // //             </div>
// // // //           )}
// // // //         </div>
// // // //       )}

// // // //       <div className="map-wrapper">
// // // //         <div ref={mapRef} style={{ height: '100%', width: '100%' }} />
        
// // // //         <button className="recenter-btn" onClick={() => locateUser(true)}>🎯</button>

// // // //         <div className="ride-overlay">
// // // //           {bookingStatus === 'confirmed' ? (
// // // //             <div className="arrival-card">
// // // //               <div className="pulse-icon">🏍️</div>
// // // //               <h3>{selectedRider?.name} is arriving!</h3>
// // // //               <p>Estimated time: <strong>{arrivalTime} mins</strong></p>
// // // //               <button className="cancel-btn" onClick={handleDeny}>Cancel Ride</button>
// // // //             </div>
// // // //           ) : selectedRider ? (
// // // //             <div className="rider-card confirm-box">
// // // //               <div className="rider-header">
// // // //                 <h3>{selectedRider.name}</h3>
// // // //                 <span>⭐ {selectedRider.rating}</span>
// // // //               </div>
// // // //               <p>{selectedRider.vehicle_model}</p>
// // // //               <div className="price-row">
// // // //                 <span>Distance: {distance.toFixed(1)} km</span>
// // // //                 <span className="total-fare">Rs. {Math.round(selectedRider.price_per_km * distance + 50)}</span>
// // // //               </div>
// // // //               <div className="action-btns">
// // // //                 <button className="deny-btn" onClick={handleDeny}>Deny</button>
// // // //                 <button className="accept-btn" onClick={handleAccept}>Accept Ride</button>
// // // //               </div>
// // // //             </div>
// // // //           ) : (
// // // //             <div className="instruction-box">
// // // //               {!dropoff ? "Enter destination to see riders" : "Tap a green rider to see fare"}
// // // //             </div>
// // // //           )}
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default BookRide;
// // // import React, { useEffect, useRef, useState } from 'react';
// // // import L from 'leaflet';
// // // import 'leaflet/dist/leaflet.css';
// // // import 'leaflet-routing-machine';
// // // import { supabase } from '../lib/supabaseClient';
// // // import DashboardHeader from '../Components/DashboardHeader';
// // // import "../Styles/BookRide.css";

// // // const iconGreen = 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png';
// // // const iconRed = 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png';
// // // const iconBlue = 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png';
// // // const shadowUrl = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png';

// // // const BookRide = () => {
// // //   const mapRef = useRef(null);
// // //   const mapInstance = useRef(null);
// // //   const routingControlRef = useRef(null);
// // //   const pickupMarkerRef = useRef(null);
// // //   const dropoffMarkerRef = useRef(null);
// // //   const movingRiderRef = useRef(null); // Reference for the animating marker
// // //   const allRiderMarkers = useRef([]); // To clear other riders on accept
  
// // //   const [pickup, setPickup] = useState({ name: "", coords: [27.7244, 68.8228] });
// // //   const [dropoff, setDropoff] = useState(null);
// // //   const [selectedRider, setSelectedRider] = useState(null);
// // //   const [distance, setDistance] = useState(0);
// // //   const [bookingStatus, setBookingStatus] = useState('idle'); 
// // //   const [arrivalTime, setArrivalTime] = useState(null);

// // //   const [searchFrom, setSearchFrom] = useState("");
// // //   const [searchTo, setSearchTo] = useState("");
// // //   const [suggestions, setSuggestions] = useState([]);
// // //   const [activeInput, setActiveInput] = useState(null);

// // //   const dropoffRef = useRef(null);
// // //   useEffect(() => { dropoffRef.current = dropoff; }, [dropoff]);

// // //   // --- 1. Initialize Map ---
// // //   useEffect(() => {
// // //     if (mapInstance.current) return;
// // //     mapInstance.current = L.map(mapRef.current).setView([27.7244, 68.8228], 14);
// // //     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(mapInstance.current);

// // //     pickupMarkerRef.current = L.marker([27.7244, 68.8228], {
// // //       icon: L.icon({ iconUrl: iconBlue, shadowUrl, iconSize: [25, 41], iconAnchor: [12, 41] })
// // //     }).addTo(mapInstance.current);

// // //     fetchRiders();
// // //     locateUser(false);
// // //   }, []);

// // //   const fetchRiders = async () => {
// // //     const { data } = await supabase.from('riders').select('*');
// // //     if (data) {
// // //       data.forEach(rider => {
// // //         const marker = L.marker([rider.lat, rider.lng], {
// // //           icon: L.icon({ iconUrl: iconGreen, shadowUrl, iconSize: [25, 41], iconAnchor: [12, 41] })
// // //         }).addTo(mapInstance.current);

// // //         marker.on('click', () => {
// // //           if (!dropoffRef.current) alert("Please select a destination first!");
// // //           else { setSelectedRider(rider); setBookingStatus('selecting'); }
// // //         });
// // //         allRiderMarkers.current.push(marker);
// // //       });
// // //     }
// // //   };

// // //   const locateUser = (shouldFly = true) => {
// // //     navigator.geolocation.getCurrentPosition((pos) => {
// // //       const coords = [pos.coords.latitude, pos.coords.longitude];
// // //       setPickup({ name: "My Current Location", coords });
// // //       setSearchFrom("My Location");
// // //       pickupMarkerRef.current.setLatLng(coords);
// // //       if (shouldFly) mapInstance.current.flyTo(coords, 15);
// // //     }, () => console.warn("GPS Denied"));
// // //   };

// // //   // --- 2. Animation Logic (The Dynamic Touch) ---
// // //   const animateRiderMovement = (startCoords, endCoords) => {
// // //     // Clear all other riders from map
// // //     allRiderMarkers.current.forEach(m => mapInstance.current.removeLayer(m));
    
// // //     // Create the moving marker
// // //     movingRiderRef.current = L.marker(startCoords, {
// // //       icon: L.icon({ iconUrl: iconGreen, shadowUrl, iconSize: [30, 46], iconAnchor: [15, 46] })
// // //     }).addTo(mapInstance.current).bindPopup("Your Rider is on the way!").openPopup();

// // //     let count = 0;
// // //     const steps = 100; // Total frames for animation
// // //     const interval = 100; // ms between frames (10 seconds total)

// // //     const timer = setInterval(() => {
// // //       count++;
// // //       const lat = startCoords[0] + (endCoords[0] - startCoords[0]) * (count / steps);
// // //       const lng = startCoords[1] + (endCoords[1] - startCoords[1]) * (count / steps);
      
// // //       movingRiderRef.current.setLatLng([lat, lng]);
      
// // //       // Auto-center map on the moving rider
// // //       if (count % 10 === 0) mapInstance.current.panTo([lat, lng]);

// // //       if (count >= steps) {
// // //         clearInterval(timer);
// // //         setBookingStatus('arrived');
// // //         movingRiderRef.current.bindPopup("<b>Rider has arrived!</b>").openPopup();
// // //       }
// // //     }, interval);
// // //   };

// // //   const handleAccept = () => {
// // //     setBookingStatus('confirmed');
// // //     setArrivalTime(3); // Visual placeholder
// // //     animateRiderMovement([selectedRider.lat, selectedRider.lng], pickup.coords);
// // //   };

// // //   // ... Search and handleSelect remain same as previous working version ...
// // //   const fetchSuggestions = async (query, type) => {
// // //     if (query.length < 3) return;
// // //     try {
// // //       const resp = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${query}&limit=5`);
// // //       const data = await resp.json();
// // //       setSuggestions(type === 'from' ? [{ isCurrentLocation: true, display_name: "Use Current Location" }, ...data] : data);
// // //     } catch (e) { console.error(e); }
// // //   };

// // //   const handleSelect = (place) => {
// // //     if (place.isCurrentLocation) { locateUser(true); setSuggestions([]); return; }
// // //     const coords = [parseFloat(place.lat), parseFloat(place.lon)];
// // //     if (activeInput === 'from') {
// // //       setPickup({ name: place.display_name, coords });
// // //       setSearchFrom(place.display_name.split(',')[0]);
// // //       pickupMarkerRef.current.setLatLng(coords);
// // //     } else {
// // //       setDropoff({ name: place.display_name, coords });
// // //       setSearchTo(place.display_name.split(',')[0]);
// // //       if (dropoffMarkerRef.current) dropoffMarkerRef.current.setLatLng(coords);
// // //       else dropoffMarkerRef.current = L.marker(coords, { icon: L.icon({ iconUrl: iconRed, shadowUrl, iconSize: [25, 41] }) }).addTo(mapInstance.current);
// // //     }
// // //     setSuggestions([]);
// // //     mapInstance.current.flyTo(coords, 14);
// // //     drawRoute(coords, activeInput);
// // //   };

// // //   const drawRoute = (target, type) => {
// // //     const p1 = type === 'from' ? target : pickup.coords;
// // //     const p2 = type === 'to' ? target : dropoffRef.current?.coords;
// // //     if (!p1 || !p2) return;
// // //     if (routingControlRef.current) mapInstance.current.removeControl(routingControlRef.current);
// // //     routingControlRef.current = L.Routing.control({
// // //       waypoints: [L.latLng(p1), L.latLng(p2)],
// // //       lineOptions: { styles: [{ color: '#000', weight: 5 }] },
// // //       show: false, addWaypoints: false, createMarker: () => null
// // //     }).on('routesfound', (e) => setDistance(e.routes[0].summary.totalDistance / 1000)).addTo(mapInstance.current);
// // //   };

// // //   return (
// // //     <div className="book-ride-page">
// // //       <DashboardHeader />
      
// // //       {/* Hide search UI when ride is confirmed to focus on the animation */}
// // //       {bookingStatus === 'idle' || bookingStatus === 'selecting' ? (
// // //         <div className="search-container">
// // //           <div className="search-box">
// // //             <input placeholder="From" value={searchFrom} onFocus={() => setActiveInput('from')} onChange={(e) => {setSearchFrom(e.target.value); fetchSuggestions(e.target.value, 'from');}} />
// // //             <div className="divider" />
// // //             <input placeholder="To" value={searchTo} onFocus={() => setActiveInput('to')} onChange={(e) => {setSearchTo(e.target.value); fetchSuggestions(e.target.value, 'to');}} />
// // //           </div>
// // //           {suggestions.length > 0 && (
// // //             <div className="suggestions-list">
// // //               {suggestions.map((s, i) => <div key={i} className="suggestion-item" onClick={() => handleSelect(s)}>{s.isCurrentLocation ? "🎯" : "📍"} {s.display_name}</div>)}
// // //             </div>
// // //           )}
// // //         </div>
// // //       ) : null}

// // //       <div className="map-wrapper">
// // //         <div ref={mapRef} style={{ height: '100%', width: '100%' }} />
// // //         <button className="recenter-btn" onClick={() => locateUser(true)}>🎯</button>

// // //         <div className="ride-overlay">
// // //           {bookingStatus === 'arrived' ? (
// // //             <div className="success-card">
// // //               <div className="success-icon">✅</div>
// // //               <h2>Rider Arrived!</h2>
// // //               <p>{selectedRider?.name} is waiting at your location.</p>
// // //               <button className="accept-btn" onClick={() => window.location.reload()}>Finish Ride</button>
// // //             </div>
// // //           ) : bookingStatus === 'confirmed' ? (
// // //             <div className="arrival-card">
// // //               <div className="pulse-icon">🏍️</div>
// // //               <h3>Tracking Rider...</h3>
// // //               <p>Meet <strong>{selectedRider?.name}</strong> at pickup point.</p>
// // //             </div>
// // //           ) : selectedRider ? (
// // //             <div className="rider-card">
// // //               <div className="rider-header">
// // //                 <h3>{selectedRider.name}</h3>
// // //                 <span>⭐ {selectedRider.rating}</span>
// // //               </div>
// // //               <p style={{color: '#666'}}>{selectedRider.vehicle_model}</p>
// // //               <div className="price-row">
// // //                 <span>Dist: {distance.toFixed(1)} km</span>
// // //                 <span className="total-fare">Rs. {Math.round(selectedRider.price_per_km * distance + 50)}</span>
// // //               </div>
// // //               <div className="action-btns">
// // //                 <button className="deny-btn" onClick={() => {setSelectedRider(null); setBookingStatus('idle');}}>Deny</button>
// // //                 <button className="accept-btn" onClick={handleAccept}>Accept Ride</button>
// // //               </div>
// // //             </div>
// // //           ) : (
// // //             <div className="instruction-box">
// // //               {dropoff ? "Select a green rider marker" : "Where are you going?"}
// // //             </div>
// // //           )}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default BookRide;
// // import React, { useEffect, useRef, useState } from 'react';
// // import L from 'leaflet';
// // import 'leaflet/dist/leaflet.css';
// // import 'leaflet-routing-machine';
// // import { supabase } from '../lib/supabaseClient';
// // import DashboardHeader from '../Components/DashboardHeader';
// // import "../Styles/BookRide.css";

// // const iconGreen = 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png';
// // const iconRed = 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png';
// // const iconBlue = 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png';
// // const shadowUrl = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png';

// // const BookRide = () => {
// //   const mapRef = useRef(null);
// //   const mapInstance = useRef(null);
// //   const routingControlRef = useRef(null);
// //   const pickupMarkerRef = useRef(null);
// //   const dropoffMarkerRef = useRef(null);
// //   const movingRiderRef = useRef(null);
// //   const allRiderMarkers = useRef([]);
  
// //   // Trip States: idle -> selecting -> confirmed -> arrived -> onTrip -> reached -> finished
// //   const [bookingStatus, setBookingStatus] = useState('idle'); 
// //   const [pickup, setPickup] = useState({ name: "", coords: [27.7244, 68.8228] });
// //   const [dropoff, setDropoff] = useState(null);
// //   const [selectedRider, setSelectedRider] = useState(null);
// //   const [distance, setDistance] = useState(0);
// //   const [userRating, setUserRating] = useState(0);

// //   // Search UI
// //   const [searchFrom, setSearchFrom] = useState("");
// //   const [searchTo, setSearchTo] = useState("");
// //   const [suggestions, setSuggestions] = useState([]);
// //   const [activeInput, setActiveInput] = useState(null);

// //   const dropoffRef = useRef(null);
// //   useEffect(() => { dropoffRef.current = dropoff; }, [dropoff]);

// //   useEffect(() => {
// //     if (mapInstance.current) return;
// //     mapInstance.current = L.map(mapRef.current).setView([27.7244, 68.8228], 14);
// //     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(mapInstance.current);

// //     pickupMarkerRef.current = L.marker([27.7244, 68.8228], {
// //       icon: L.icon({ iconUrl: iconBlue, shadowUrl, iconSize: [25, 41], iconAnchor: [12, 41] })
// //     }).addTo(mapInstance.current);

// //     fetchRiders();
// //     locateUser(false);
// //   }, []);

// //   const fetchRiders = async () => {
// //     const { data } = await supabase.from('riders').select('*');
// //     if (data) {
// //       data.forEach(rider => {
// //         const marker = L.marker([rider.lat, rider.lng], {
// //           icon: L.icon({ iconUrl: iconGreen, shadowUrl, iconSize: [25, 41], iconAnchor: [12, 41] })
// //         }).addTo(mapInstance.current);

// //         marker.on('click', () => {
// //           if (!dropoffRef.current) alert("Please select a destination first!");
// //           else { setSelectedRider(rider); setBookingStatus('selecting'); }
// //         });
// //         allRiderMarkers.current.push(marker);
// //       });
// //     }
// //   };

// //   const locateUser = (shouldFly = true) => {
// //     navigator.geolocation.getCurrentPosition((pos) => {
// //       const coords = [pos.coords.latitude, pos.coords.longitude];
// //       setPickup({ name: "My Current Location", coords });
// //       setSearchFrom("My Location");
// //       pickupMarkerRef.current.setLatLng(coords);
// //       if (shouldFly) mapInstance.current.flyTo(coords, 15);
// //     }, () => console.warn("GPS Denied"));
// //   };

// //   // --- REUSABLE ANIMATION ENGINE ---
// //   const animateMovement = (start, end, nextStatus) => {
// //     let count = 0;
// //     const steps = 60; 
// //     const interval = 50; 

// //     const timer = setInterval(() => {
// //       count++;
// //       const lat = start[0] + (end[0] - start[0]) * (count / steps);
// //       const lng = start[1] + (end[1] - start[1]) * (count / steps);
      
// //       movingRiderRef.current.setLatLng([lat, lng]);
// //       if (count % 5 === 0) mapInstance.current.panTo([lat, lng]);

// //       if (count >= steps) {
// //         clearInterval(timer);
// //         setBookingStatus(nextStatus);
// //       }
// //     }, interval);
// //   };

// //   const handleAccept = () => {
// //     setBookingStatus('confirmed');
// //     allRiderMarkers.current.forEach(m => mapInstance.current.removeLayer(m));
// //     movingRiderRef.current = L.marker([selectedRider.lat, selectedRider.lng], {
// //       icon: L.icon({ iconUrl: iconGreen, shadowUrl, iconSize: [30, 46], iconAnchor: [15, 46] })
// //     }).addTo(mapInstance.current);
    
// //     animateMovement([selectedRider.lat, selectedRider.lng], pickup.coords, 'arrived');
// //   };

// //   const handleStartTrip = () => {
// //     setBookingStatus('onTrip');
// //     animateMovement(pickup.coords, dropoff.coords, 'reached');
// //   };

// //   // ... (Keep Search & Selection Logic from previous version) ...
// //   const fetchSuggestions = async (query, type) => {
// //     if (query.length < 3) return;
// //     try {
// //       const resp = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${query}&limit=5`);
// //       const data = await resp.json();
// //       setSuggestions(type === 'from' ? [{ isCurrentLocation: true, display_name: "Use Current Location" }, ...data] : data);
// //     } catch (e) { console.error(e); }
// //   };

// //   const handleSelect = (place) => {
// //     if (place.isCurrentLocation) { locateUser(true); setSuggestions([]); return; }
// //     const coords = [parseFloat(place.lat), parseFloat(place.lon)];
// //     if (activeInput === 'from') {
// //       setPickup({ name: place.display_name, coords });
// //       setSearchFrom(place.display_name.split(',')[0]);
// //       pickupMarkerRef.current.setLatLng(coords);
// //     } else {
// //       setDropoff({ name: place.display_name, coords });
// //       setSearchTo(place.display_name.split(',')[0]);
// //       if (dropoffMarkerRef.current) dropoffMarkerRef.current.setLatLng(coords);
// //       else dropoffMarkerRef.current = L.marker(coords, { icon: L.icon({ iconUrl: iconRed, shadowUrl, iconSize: [25, 41] }) }).addTo(mapInstance.current);
// //     }
// //     setSuggestions([]);
// //     mapInstance.current.flyTo(coords, 14);
// //     drawRoute(coords, activeInput);
// //   };

// //   const drawRoute = (target, type) => {
// //     const p1 = type === 'from' ? target : pickup.coords;
// //     const p2 = type === 'to' ? target : dropoffRef.current?.coords;
// //     if (!p1 || !p2) return;
// //     if (routingControlRef.current) mapInstance.current.removeControl(routingControlRef.current);
// //     routingControlRef.current = L.Routing.control({
// //       waypoints: [L.latLng(p1), L.latLng(p2)],
// //       lineOptions: { styles: [{ color: '#000', weight: 5 }] },
// //       show: false, addWaypoints: false, createMarker: () => null
// //     }).on('routesfound', (e) => setDistance(e.routes[0].summary.totalDistance / 1000)).addTo(mapInstance.current);
// //   };

// //   return (
// //     <div className="book-ride-page">
// //       <DashboardHeader />
      
// //       {bookingStatus === 'idle' || bookingStatus === 'selecting' ? (
// //         <div className="search-container">
// //           <div className="search-box">
// //             <input placeholder="From" value={searchFrom} onFocus={() => setActiveInput('from')} onChange={(e) => {setSearchFrom(e.target.value); fetchSuggestions(e.target.value, 'from');}} />
// //             <div className="divider" />
// //             <input placeholder="To" value={searchTo} onFocus={() => setActiveInput('to')} onChange={(e) => {setSearchTo(e.target.value); fetchSuggestions(e.target.value, 'to');}} />
// //           </div>
// //           {suggestions.length > 0 && (
// //             <div className="suggestions-list">
// //               {suggestions.map((s, i) => <div key={i} className="suggestion-item" onClick={() => handleSelect(s)}>{s.isCurrentLocation ? "🎯" : "📍"} {s.display_name}</div>)}
// //             </div>
// //           )}
// //         </div>
// //       ) : null}

// //       <div className="map-wrapper">
// //         <div ref={mapRef} style={{ height: '100%', width: '100%' }} />

// //         <div className="ride-overlay">
// //           {/* 1. SELECTION CARD */}
// //           {bookingStatus === 'selecting' && (
// //             <div className="rider-card">
// //               <div className="rider-header"><h3>{selectedRider?.name}</h3><span>⭐ {selectedRider?.rating}</span></div>
// //               <div className="price-row"><span>{distance.toFixed(1)} km</span><span className="total-fare">Rs. {Math.round(selectedRider?.price_per_km * distance + 50)}</span></div>
// //               <div className="action-btns">
// //                 <button className="deny-btn" onClick={() => setBookingStatus('idle')}>Cancel</button>
// //                 <button className="accept-btn" onClick={handleAccept}>Accept Ride</button>
// //               </div>
// //             </div>
// //           )}

// //           {/* 2. RIDER ARRIVING */}
// //           {bookingStatus === 'confirmed' && <div className="arrival-card"><div className="pulse-icon">🏍️</div><h3>Rider is arriving...</h3></div>}

// //           {/* 3. RIDER AT PICKUP */}
// //           {bookingStatus === 'arrived' && (
// //             <div className="arrival-card">
// //               <h3>Rider has arrived!</h3>
// //               <p>Meet <b>{selectedRider?.name}</b> at your location.</p>
// //               <button className="accept-btn" onClick={handleStartTrip}>Start Journey</button>
// //             </div>
// //           )}

// //           {/* 4. ON TRIP */}
// //           {bookingStatus === 'onTrip' && <div className="arrival-card"><div className="pulse-icon">🛣️</div><h3>On the way to destination...</h3></div>}

// //           {/* 5. REACHED DESTINATION */}
// //           {bookingStatus === 'reached' && (
// //             <div className="arrival-card">
// //               <h2>You have arrived!</h2>
// //               <button className="accept-btn" onClick={() => setBookingStatus('finished')}>Finish Trip</button>
// //             </div>
// //           )}

// //           {/* 6. RECEIPT & RATING */}
// //           {bookingStatus === 'finished' && (
// //             <div className="receipt-card">
// //               <div className="receipt-header">
// //                 <div className="check-icon">✔</div>
// //                 <h2>Trip Summary</h2>
// //               </div>
// //               <div className="receipt-body">
// //                 <div className="r-row"><span>Base Fare</span><span>Rs. 50</span></div>
// //                 <div className="r-row"><span>Distance ({distance.toFixed(1)} km)</span><span>Rs. {Math.round(selectedRider?.price_per_km * distance)}</span></div>
// //                 <div className="r-row total"><span>Total Paid</span><span>Rs. {Math.round(selectedRider?.price_per_km * distance + 50)}</span></div>
// //               </div>
// //               <div className="rating-section">
// //                 <p>Rate your ride with {selectedRider?.name}</p>
// //                 <div className="stars">
// //                   {[1,2,3,4,5].map(star => (
// //                     <span key={star} onClick={() => setUserRating(star)} style={{color: userRating >= star ? '#fab005' : '#ddd'}}>★</span>
// //                   ))}
// //                 </div>
// //               </div>
// //               <button className="accept-btn" onClick={() => window.location.reload()}>Done</button>
// //             </div>
// //           )}

// //           {bookingStatus === 'idle' && (
// //             <div className="instruction-box">{dropoff ? "Tap a rider on map" : "Enter destination above"}</div>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default BookRide;
// import React, { useEffect, useRef, useState } from 'react';
// import L from 'leaflet';
// import 'leaflet/dist/leaflet.css';
// import 'leaflet-routing-machine';
// import { supabase } from '../lib/supabaseClient';
// import DashboardHeader from '../Components/DashboardHeader';
// import "../Styles/BookRide.css";

// const iconGreen = 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png';
// const iconRed = 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png';
// const iconBlue = 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png';
// const shadowUrl = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png';

// const BookRide = () => {
//   const mapRef = useRef(null);
//   const mapInstance = useRef(null);
//   const routingControlRef = useRef(null);
//   const pickupMarkerRef = useRef(null);
//   const dropoffMarkerRef = useRef(null);
//   const movingRiderRef = useRef(null);
//   const allRiderMarkers = useRef([]);
  
//   const [bookingStatus, setBookingStatus] = useState('idle'); 
//   const [pickup, setPickup] = useState({ name: "", coords: [27.7244, 68.8228] });
//   const [dropoff, setDropoff] = useState(null);
//   const [selectedRider, setSelectedRider] = useState(null);
//   const [distance, setDistance] = useState(0);
//   const [userRating, setUserRating] = useState(0);

//   const [searchFrom, setSearchFrom] = useState("");
//   const [searchTo, setSearchTo] = useState("");
//   const [suggestions, setSuggestions] = useState([]);
//   const [activeInput, setActiveInput] = useState(null);

//   const dropoffRef = useRef(null);
//   useEffect(() => { dropoffRef.current = dropoff; }, [dropoff]);

//   useEffect(() => {
//     if (mapInstance.current) return;
//     mapInstance.current = L.map(mapRef.current).setView([27.7244, 68.8228], 14);
//     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(mapInstance.current);

//     pickupMarkerRef.current = L.marker([27.7244, 68.8228], {
//       icon: L.icon({ iconUrl: iconBlue, shadowUrl, iconSize: [25, 41], iconAnchor: [12, 41] })
//     }).addTo(mapInstance.current);

//     fetchRiders();
//     locateUser(false);
//   }, []);

//   const fetchRiders = async () => {
//     const { data } = await supabase.from('riders').select('*');
//     if (data) {
//       data.forEach(rider => {
//         const marker = L.marker([rider.lat, rider.lng], {
//           icon: L.icon({ iconUrl: iconGreen, shadowUrl, iconSize: [25, 41], iconAnchor: [12, 41] })
//         }).addTo(mapInstance.current);

//         marker.on('click', () => {
//           if (!dropoffRef.current) alert("Please select a destination first!");
//           else { setSelectedRider(rider); setBookingStatus('selecting'); }
//         });
//         allRiderMarkers.current.push(marker);
//       });
//     }
//   };

//   const locateUser = (shouldFly = true) => {
//     navigator.geolocation.getCurrentPosition((pos) => {
//       const coords = [pos.coords.latitude, pos.coords.longitude];
//       setPickup({ name: "My Current Location", coords });
//       setSearchFrom("My Location");
//       pickupMarkerRef.current.setLatLng(coords);
//       if (shouldFly) mapInstance.current.flyTo(coords, 15);
//     }, () => console.warn("GPS Denied"));
//   };

//   // --- LOCALIZED SEARCH (Pakistan Only) ---
//   const fetchSuggestions = async (query, type) => {
//     if (query.length < 3 || query === "My Location") return;
    
//     // viewbox for Sukkur/Sindh to prioritize local results
//     const viewbox = "68.75,27.80,68.90,27.65"; 
//     const url = `https://nominatim.openstreetmap.org/search?format=json&q=${query}&countrycodes=pk&viewbox=${viewbox}&bounded=0&limit=5`;

//     try {
//       const resp = await fetch(url);
//       const data = await resp.json();
//       setSuggestions(type === 'from' ? [{ isCurrentLocation: true, display_name: "Use Current Location" }, ...data] : data);
//     } catch (e) { console.error("Search error", e); }
//   };

//   // --- ANIMATION ENGINE ---
//   const animateMovement = (start, end, nextStatus) => {
//     let count = 0;
//     const steps = 80; 
//     const interval = 40; 

//     const timer = setInterval(() => {
//       count++;
//       const lat = start[0] + (end[0] - start[0]) * (count / steps);
//       const lng = start[1] + (end[1] - start[1]) * (count / steps);
      
//       movingRiderRef.current.setLatLng([lat, lng]);
//       if (count % 10 === 0) mapInstance.current.panTo([lat, lng]);

//       if (count >= steps) {
//         clearInterval(timer);
//         setBookingStatus(nextStatus);
//       }
//     }, interval);
//   };

//   const handleAccept = () => {
//     setBookingStatus('confirmed');
//     allRiderMarkers.current.forEach(m => mapInstance.current.removeLayer(m));
//     movingRiderRef.current = L.marker([selectedRider.lat, selectedRider.lng], {
//       icon: L.icon({ iconUrl: iconGreen, shadowUrl, iconSize: [30, 46], iconAnchor: [15, 46] })
//     }).addTo(mapInstance.current);
    
//     animateMovement([selectedRider.lat, selectedRider.lng], pickup.coords, 'arrived');
//   };

//   const handleStartTrip = () => {
//     setBookingStatus('onTrip');
//     animateMovement(pickup.coords, dropoff.coords, 'reached');
//   };

//   const handleSelect = (place) => {
//     if (place.isCurrentLocation) { locateUser(true); setSuggestions([]); return; }
//     const coords = [parseFloat(place.lat), parseFloat(place.lon)];
//     if (activeInput === 'from') {
//       setPickup({ name: place.display_name, coords });
//       setSearchFrom(place.display_name.split(',')[0]);
//       pickupMarkerRef.current.setLatLng(coords);
//     } else {
//       setDropoff({ name: place.display_name, coords });
//       setSearchTo(place.display_name.split(',')[0]);
//       if (dropoffMarkerRef.current) dropoffMarkerRef.current.setLatLng(coords);
//       else dropoffMarkerRef.current = L.marker(coords, { icon: L.icon({ iconUrl: iconRed, shadowUrl, iconSize: [25, 41] }) }).addTo(mapInstance.current);
//     }
//     setSuggestions([]);
//     mapInstance.current.flyTo(coords, 14);
//     drawRoute(coords, activeInput);
//   };

//   const drawRoute = (target, type) => {
//     const p1 = type === 'from' ? target : pickup.coords;
//     const p2 = type === 'to' ? target : dropoffRef.current?.coords;
//     if (!p1 || !p2) return;
//     if (routingControlRef.current) mapInstance.current.removeControl(routingControlRef.current);
//     routingControlRef.current = L.Routing.control({
//       waypoints: [L.latLng(p1), L.latLng(p2)],
//       lineOptions: { styles: [{ color: '#000', weight: 5 }] },
//       show: false, addWaypoints: false, createMarker: () => null
//     }).on('routesfound', (e) => setDistance(e.routes[0].summary.totalDistance / 1000)).addTo(mapInstance.current);
//   };

//   return (
//     <div className="book-ride-page">
//       <DashboardHeader />
      
//       {(bookingStatus === 'idle' || bookingStatus === 'selecting') && (
//         <div className="search-container">
//           <div className="search-box">
//             <input placeholder="From (Sukkur, Pakistan)" value={searchFrom} onFocus={() => setActiveInput('from')} onChange={(e) => {setSearchFrom(e.target.value); fetchSuggestions(e.target.value, 'from');}} />
//             <div className="divider" />
//             <input placeholder="Where to?" value={searchTo} onFocus={() => setActiveInput('to')} onChange={(e) => {setSearchTo(e.target.value); fetchSuggestions(e.target.value, 'to');}} />
//           </div>
//           {suggestions.length > 0 && (
//             <div className="suggestions-list">
//               {suggestions.map((s, i) => <div key={i} className="suggestion-item" onClick={() => handleSelect(s)}>{s.isCurrentLocation ? "🎯" : "📍"} {s.display_name}</div>)}
//             </div>
//           )}
//         </div>
//       )}

//       <div className="map-wrapper">
//         <div ref={mapRef} style={{ height: '100%', width: '100%' }} />

//         <div className="ride-overlay">
//           {/* TRIP LIFECYCLE CARDS */}
//           {bookingStatus === 'selecting' && (
//             <div className="rider-card">
//               <div className="rider-header"><h3>{selectedRider?.name}</h3><span>⭐ {selectedRider?.rating}</span></div>
//               <div className="price-row"><span>{distance.toFixed(1)} km</span><span className="total-fare">Rs. {Math.round(selectedRider?.price_per_km * distance + 50)}</span></div>
//               <div className="action-btns">
//                 <button className="deny-btn" onClick={() => setBookingStatus('idle')}>Cancel</button>
//                 <button className="accept-btn" onClick={handleAccept}>Accept Ride</button>
//               </div>
//             </div>
//           )}

//           {bookingStatus === 'confirmed' && <div className="arrival-card"><h3>Rider is arriving...</h3><div className="pulse-icon">🏍️</div></div>}

//           {bookingStatus === 'arrived' && (
//             <div className="arrival-card">
//               <h3>Rider has arrived!</h3>
//               <p>Meet <b>{selectedRider?.name}</b> at your pickup point.</p>
//               <button className="accept-btn" onClick={handleStartTrip}>Start Journey</button>
//             </div>
//           )}

//           {bookingStatus === 'onTrip' && <div className="arrival-card"><h3>Trip in Progress...</h3><div className="pulse-icon">🛣️</div></div>}

//           {bookingStatus === 'reached' && (
//             <div className="arrival-card">
//               <h2>Destination Reached!</h2>
//               <p>Hope you had a safe ride.</p>
//               <button className="accept-btn" onClick={() => setBookingStatus('finished')}>Finish & View Receipt</button>
//             </div>
//           )}

//           {/* FINAL RECEIPT CARD */}
//           {bookingStatus === 'finished' && (
//             <div className="receipt-card">
//               <div className="check-icon">✔</div>
//               <h2>Trip Receipt</h2>
//               <div className="receipt-details">
//                 <div className="r-row"><span>Rider</span><span>{selectedRider?.name}</span></div>
//                 <div className="r-row"><span>Base Fare</span><span>Rs. 50</span></div>
//                 <div className="r-row"><span>Distance ({distance.toFixed(1)} km)</span><span>Rs. {Math.round(selectedRider?.price_per_km * distance)}</span></div>
//                 <div className="r-row total"><span>Total Charged</span><span>Rs. {Math.round(selectedRider?.price_per_km * distance + 50)}</span></div>
//               </div>
//               <div className="rating-box">
//                 <p>Rate your Experience</p>
//                 <div className="stars">
//                   {[1,2,3,4,5].map(s => <span key={s} onClick={() => setUserRating(s)} style={{color: userRating >= s ? '#FFD700' : '#ccc'}}>★</span>)}
//                 </div>
//               </div>
//               <button className="accept-btn" onClick={() => window.location.reload()}>Back to Home</button>
//             </div>
//           )}

//           {bookingStatus === 'idle' && (
//             <div className="instruction-box">{dropoff ? "Tap a green marker" : "Set your destination"}</div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BookRide;
import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine';
import { supabase } from '../lib/supabaseClient';
import DashboardHeader from '../Components/DashboardHeader';
import "../Styles/BookRide.css";

const iconGreen = 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png';
const iconRed = 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png';
const iconBlue = 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png';
const shadowUrl = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png';

const BookRide = () => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const routingControlRef = useRef(null);
  const pickupMarkerRef = useRef(null);
  const dropoffMarkerRef = useRef(null);
  const movingRiderRef = useRef(null);
  const allRiderMarkers = useRef([]);
  
  // States
  const [bookingStatus, setBookingStatus] = useState('idle'); 
  const [pickup, setPickup] = useState({ name: "", coords: [27.7244, 68.8228] });
  const [dropoff, setDropoff] = useState(null);
  const [selectedRider, setSelectedRider] = useState(null);
  const [distance, setDistance] = useState(0);
  const [userRating, setUserRating] = useState(0);

  // Search UI
  const [searchFrom, setSearchFrom] = useState("");
  const [searchTo, setSearchTo] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [activeInput, setActiveInput] = useState(null);

  const dropoffRef = useRef(null);
  useEffect(() => { dropoffRef.current = dropoff; }, [dropoff]);

  // Initialize Map
  useEffect(() => {
    if (mapInstance.current) return;
    mapInstance.current = L.map(mapRef.current).setView([27.7244, 68.8228], 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(mapInstance.current);

    pickupMarkerRef.current = L.marker([27.7244, 68.8228], {
      icon: L.icon({ iconUrl: iconBlue, shadowUrl, iconSize: [25, 41], iconAnchor: [12, 41] })
    }).addTo(mapInstance.current);

    fetchRiders();
    locateUser(false);
  }, []);

  const fetchRiders = async () => {
    const { data } = await supabase.from('riders').select('*');
    if (data) {
      data.forEach(rider => {
        const marker = L.marker([rider.lat, rider.lng], {
          icon: L.icon({ iconUrl: iconGreen, shadowUrl, iconSize: [25, 41], iconAnchor: [12, 41] })
        }).addTo(mapInstance.current);

        marker.on('click', () => {
          if (!dropoffRef.current) alert("Please select a destination first!");
          else { setSelectedRider(rider); setBookingStatus('selecting'); }
        });
        allRiderMarkers.current.push(marker);
      });
    }
  };

  const locateUser = (shouldFly = true) => {
    navigator.geolocation.getCurrentPosition((pos) => {
      const coords = [pos.coords.latitude, pos.coords.longitude];
      setPickup({ name: "My Current Location", coords });
      setSearchFrom("My Location");
      pickupMarkerRef.current.setLatLng(coords);
      if (shouldFly && mapInstance.current) {
        mapInstance.current.flyTo(coords, 16);
      }
    }, () => console.warn("GPS Denied"));
  };

  const fetchSuggestions = async (query, type) => {
    if (query.length < 3 || query === "My Location") return;
    const viewbox = "68.75,27.80,68.90,27.65"; 
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${query}&countrycodes=pk&viewbox=${viewbox}&bounded=0&limit=5`;
    try {
      const resp = await fetch(url);
      const data = await resp.json();
      setSuggestions(type === 'from' ? [{ isCurrentLocation: true, display_name: "Use Current Location" }, ...data] : data);
    } catch (e) { console.error(e); }
  };

  const handleSelect = (place) => {
    if (place.isCurrentLocation) { locateUser(true); setSuggestions([]); return; }
    const coords = [parseFloat(place.lat), parseFloat(place.lon)];
    if (activeInput === 'from') {
      setPickup({ name: place.display_name, coords });
      setSearchFrom(place.display_name.split(',')[0]);
      pickupMarkerRef.current.setLatLng(coords);
    } else {
      setDropoff({ name: place.display_name, coords });
      setSearchTo(place.display_name.split(',')[0]);
      if (dropoffMarkerRef.current) dropoffMarkerRef.current.setLatLng(coords);
      else dropoffMarkerRef.current = L.marker(coords, { icon: L.icon({ iconUrl: iconRed, shadowUrl, iconSize: [25, 41] }) }).addTo(mapInstance.current);
    }
    setSuggestions([]);
    mapInstance.current.flyTo(coords, 14);
    drawRoute(coords, activeInput);
  };

  const drawRoute = (target, type) => {
    const p1 = type === 'from' ? target : pickup.coords;
    const p2 = type === 'to' ? target : dropoffRef.current?.coords;
    if (!p1 || !p2) return;
    if (routingControlRef.current) mapInstance.current.removeControl(routingControlRef.current);
    routingControlRef.current = L.Routing.control({
      waypoints: [L.latLng(p1), L.latLng(p2)],
      lineOptions: { styles: [{ color: '#000', weight: 5 }] },
      show: false, addWaypoints: false, createMarker: () => null
    }).on('routesfound', (e) => setDistance(e.routes[0].summary.totalDistance / 1000)).addTo(mapInstance.current);
  };

  // Animation Engine
  const animateMovement = (start, end, nextStatus) => {
    let count = 0;
    const steps = 80; 
    const interval = 40; 
    const timer = setInterval(() => {
      count++;
      const lat = start[0] + (end[0] - start[0]) * (count / steps);
      const lng = start[1] + (end[1] - start[1]) * (count / steps);
      movingRiderRef.current.setLatLng([lat, lng]);
      if (count % 10 === 0) mapInstance.current.panTo([lat, lng]);
      if (count >= steps) {
        clearInterval(timer);
        setBookingStatus(nextStatus);
      }
    }, interval);
  };

  const handleAccept = () => {
    setBookingStatus('confirmed');
    allRiderMarkers.current.forEach(m => mapInstance.current.removeLayer(m));
    movingRiderRef.current = L.marker([selectedRider.lat, selectedRider.lng], {
      icon: L.icon({ iconUrl: iconGreen, shadowUrl, iconSize: [30, 46], iconAnchor: [15, 46] })
    }).addTo(mapInstance.current);
    animateMovement([selectedRider.lat, selectedRider.lng], pickup.coords, 'arrived');
  };

  return (
    <div className="book-ride-page">
      <DashboardHeader />
      
      {(bookingStatus === 'idle' || bookingStatus === 'selecting') && (
        <div className="search-container">
          <div className="search-box">
            <input placeholder="Pick-up Point" value={searchFrom} onFocus={() => setActiveInput('from')} onChange={(e) => {setSearchFrom(e.target.value); fetchSuggestions(e.target.value, 'from');}} />
            <div className="divider" />
            <input placeholder="Where to?" value={searchTo} onFocus={() => setActiveInput('to')} onChange={(e) => {setSearchTo(e.target.value); fetchSuggestions(e.target.value, 'to');}} />
          </div>
          {suggestions.length > 0 && (
            <div className="suggestions-list">
              {suggestions.map((s, i) => <div key={i} className="suggestion-item" onClick={() => handleSelect(s)}>{s.isCurrentLocation ? "🎯" : "📍"} {s.display_name}</div>)}
            </div>
          )}
        </div>
      )}

      <div className="map-wrapper">
        <div ref={mapRef} style={{ height: '100%', width: '100%' }} />

        {/* RECENTER BUTTON ADDED BACK HERE */}
        {(bookingStatus === 'idle' || bookingStatus === 'selecting') && (
          <button className="recenter-btn" onClick={() => locateUser(true)} title="My Location">
            🎯
          </button>
        )}

        <div className="ride-overlay">
          {/* LIFE CYCLE CARDS */}
          {bookingStatus === 'selecting' && (
            <div className="rider-card">
              <div className="rider-header"><h3>{selectedRider?.name}</h3><span>⭐ {selectedRider?.rating}</span></div>
              <div className="price-row"><span>{distance.toFixed(1)} km</span><span className="total-fare">Rs. {Math.round(selectedRider?.price_per_km * distance + 50)}</span></div>
              <div className="action-btns">
                <button className="deny-btn" onClick={() => setBookingStatus('idle')}>Cancel</button>
                <button className="accept-btn" onClick={handleAccept}>Accept Ride</button>
              </div>
            </div>
          )}

          {bookingStatus === 'confirmed' && <div className="arrival-card"><h3>Rider is arriving...</h3><div className="pulse-icon">🏍️</div></div>}

          {bookingStatus === 'arrived' && (
            <div className="arrival-card">
              <h3>Rider has arrived!</h3>
              <p>Meet <b>{selectedRider?.name}</b> at your location.</p>
              <button className="accept-btn" onClick={() => { setBookingStatus('onTrip'); animateMovement(pickup.coords, dropoff.coords, 'reached'); }}>Start Journey</button>
            </div>
          )}

          {bookingStatus === 'onTrip' && <div className="arrival-card"><h3>Heading to destination...</h3><div className="pulse-icon">🛣️</div></div>}

          {bookingStatus === 'reached' && (
            <div className="arrival-card">
              <h2>Destination Reached!</h2>
              <button className="accept-btn" onClick={() => setBookingStatus('finished')}>Finish & View Receipt</button>
            </div>
          )}

          {bookingStatus === 'finished' && (
            <div className="receipt-card">
              <div className="check-icon">✔</div>
              <h2>Trip Receipt</h2>
              <div className="receipt-details">
                <div className="r-row"><span>Rider</span><span>{selectedRider?.name}</span></div>
                <div className="r-row"><span>Distance ({distance.toFixed(1)} km)</span><span>Rs. {Math.round(selectedRider?.price_per_km * distance)}</span></div>
                <div className="r-row total"><span>Total Charged</span><span>Rs. {Math.round(selectedRider?.price_per_km * distance + 50)}</span></div>
              </div>
              <div className="rating-box">
                <p>How was your ride?</p>
                <div className="stars">
                  {[1,2,3,4,5].map(s => <span key={s} onClick={() => setUserRating(s)} style={{color: userRating >= s ? '#FFD700' : '#ccc'}}>★</span>)}
                </div>
              </div>
              <button className="accept-btn" onClick={() => window.location.reload()}>Back to Home</button>
            </div>
          )}

          {bookingStatus === 'idle' && (
            <div className="instruction-box">{dropoff ? "Select a rider from the map" : "Enter your destination"}</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookRide;