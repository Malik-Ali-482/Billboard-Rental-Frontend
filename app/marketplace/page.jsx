'use client';

import { useEffect, useState, useRef } from 'react';
import { apiRequest } from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function MarketplaceMap() {
  const router = useRouter();
  const [allBillboards, setAllBillboards] = useState([]);
  const [filteredBillboards, setFilteredBillboards] = useState([]);

  const [maxPrice, setMaxPrice] = useState('');
  const [size, setSize] = useState('');
  const [location, setLocation] = useState('');

  const mapRef = useRef(null);

  useEffect(() => {
    loadBillboards();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [maxPrice, size, location, allBillboards]);

  useEffect(() => {
    initMap();
  }, [filteredBillboards]);

  async function loadBillboards() {
    try {
      const data = await apiRequest('/billboards/approved');
      setAllBillboards(data);
      setFilteredBillboards(data);
    } catch {
      alert('Failed to load billboards');
    }
  }

  function applyFilters() {
    let result = [...allBillboards];

    if (maxPrice) {
      result = result.filter(b => b.pricePerDay <= Number(maxPrice));
    }

    if (size) {
      result = result.filter(b => b.size === size);
    }

    if (location) {
      result = result.filter(b =>
        b.locationName.toLowerCase().includes(location.toLowerCase())
      );
    }

    setFilteredBillboards(result);
  }

  async function initMap() {
    const L = (await import('leaflet')).default;

    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl:
        'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      iconUrl:
        'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl:
        'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    });

    const map = L.map('map').setView([33.6844, 73.0479], 12);
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

    filteredBillboards.forEach(b => {
      L.marker([b.lat, b.lon])
        .addTo(map)
        .bindPopup(
          `<b>${b.title}</b><br/>${b.locationName}<br/>Click for details`
        )
        .on('click', () => router.push(`/billboards/${b.id}`));
    });
  }

  return (
    <main className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-2">Billboard Marketplace</h1>
      <p className="text-gray-600 mb-6">
        Filter and explore billboard locations
      </p>

      {/* FILTER CARD */}
      <div className="bg-white p-4 rounded-xl shadow flex flex-wrap gap-4 items-end">
        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Max Price (Rs)</label>
          <input
            type="number"
            placeholder="e.g. 5000"
            value={maxPrice}
            onChange={e => setMaxPrice(e.target.value)}
            className="border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Size</label>
          <select
            value={size}
            onChange={e => setSize(e.target.value)}
            className="border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
          >
            <option value="">All Sizes</option>
            <option value="10x5">10x5</option>
            <option value="15x8">15x8</option>
            <option value="20x10">20x10</option>
            <option value="30x15">30x15</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Location</label>
          <input
            placeholder="e.g. Blue Area"
            value={location}
            onChange={e => setLocation(e.target.value)}
            className="border rounded px-3 py-2 focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <button
          onClick={() => {
            setMaxPrice('');
            setSize('');
            setLocation('');
          }}
          className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded font-medium"
        >
          Clear Filters
        </button>
      </div>

      {/* MAP */}
      <div
        id="map"
        className="h-[75vh] w-full rounded-xl mt-6 shadow"
      />
    </main>
  );
}
