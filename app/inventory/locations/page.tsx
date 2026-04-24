'use client';

import { MainLayout } from '@/components/main-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useERPStore } from '@/lib/store';
import {
  Plus,
  Edit,
  Trash2,
  MapPin,
  Thermometer,
  Droplets,
} from 'lucide-react';
import { useState } from 'react';
import type { InventoryBatch } from '@/lib/types';

function LocationForm({
  location,
  onClose,
}: {
  location?: { id: string; name: string; type: string; capacity: number; temperature?: number; humidity?: number };
  onClose: () => void;
}) {
  const [formData, setFormData] = useState(
    location || {
      name: '',
      type: 'cold_storage',
      capacity: 1000,
      temperature: 8,
      humidity: 85,
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement location storage
    alert('Location management functionality will be implemented soon!');
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Location Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            placeholder="e.g., Cold Storage A"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Type
          </label>
          <select
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
          >
            <option value="cold_storage">Cold Storage</option>
            <option value="dry_storage">Dry Storage</option>
            <option value="warehouse">Warehouse</option>
            <option value="refrigerated">Refrigerated</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Capacity (units)
          </label>
          <input
            type="number"
            value={formData.capacity}
            onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) })}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Temperature (°C)
          </label>
          <input
            type="number"
            step="0.1"
            value={formData.temperature}
            onChange={(e) => setFormData({ ...formData, temperature: parseFloat(e.target.value) })}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Humidity (%)
          </label>
          <input
            type="number"
            value={formData.humidity}
            onChange={(e) => setFormData({ ...formData, humidity: parseInt(e.target.value) })}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
          />
        </div>
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button variant="outline" onClick={onClose} type="button">
          Cancel
        </Button>
        <Button className="bg-primary hover:bg-primary/90">
          {location ? 'Update' : 'Create'} Location
        </Button>
      </div>
    </form>
  );
}

export default function LocationsPage() {
  const batches = useERPStore((state) => state.batches);
  const [showForm, setShowForm] = useState(false);

  // Mock locations data - in a real app this would come from the store
  const locations = [
    { id: '1', name: 'Cold Storage A', type: 'cold_storage', capacity: 2000, temperature: 8, humidity: 85 },
    { id: '2', name: 'Cold Storage B', type: 'cold_storage', capacity: 1500, temperature: 8, humidity: 82 },
    { id: '3', name: 'Dry Storage', type: 'dry_storage', capacity: 3000, temperature: 20, humidity: 50 },
  ];

  const getLocationStats = (locationName: string) => {
    const locationBatches = batches.filter(b => b.location === locationName);
    const totalQuantity = locationBatches.reduce((sum, b) => sum + b.quantity, 0);
    const capacity = locations.find(l => l.name === locationName)?.capacity || 0;
    const utilization = capacity > 0 ? (totalQuantity / capacity) * 100 : 0;
    return { totalQuantity, utilization: Math.round(utilization) };
  };

  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Inventory Locations</h1>
            <p className="text-muted-foreground mt-2">
              Manage storage locations and monitor capacity utilization.
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            New Location
          </Button>
        </div>

        {/* Add Form Modal */}
        {showForm && (
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                Add New Location
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>
            <LocationForm onClose={() => setShowForm(false)} />
          </Card>
        )}

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((location) => {
            const stats = getLocationStats(location.name);
            return (
              <Card key={location.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {location.name}
                      </h3>
                      <span className="text-sm text-muted-foreground capitalize">
                        {location.type.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-accent rounded-lg">
                      <Edit className="w-4 h-4 text-muted-foreground" />
                    </button>
                    <button className="p-2 hover:bg-accent rounded-lg">
                      <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Thermometer className="w-4 h-4" />
                    <span>{location.temperature}°C</span>
                    <Droplets className="w-4 h-4 ml-2" />
                    <span>{location.humidity}% humidity</span>
                  </div>

                  <div className="pt-4 border-t border-border space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Capacity</span>
                      <span className="font-medium text-foreground">
                        {location.capacity.toLocaleString()} units
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Current Stock</span>
                      <span className="font-medium text-foreground">
                        {stats.totalQuantity.toLocaleString()} units
                      </span>
                    </div>
                    <div className="mt-4">
                      <div className="flex justify-between mb-1">
                        <span className="text-xs text-muted-foreground">
                          Utilization
                        </span>
                        <span className="text-xs font-medium text-foreground">
                          {stats.utilization}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            stats.utilization > 80
                              ? 'bg-red-500'
                              : stats.utilization > 60
                              ? 'bg-yellow-500'
                              : 'bg-green-500'
                          }`}
                          style={{ width: `${Math.min(stats.utilization, 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </MainLayout>
  );
}