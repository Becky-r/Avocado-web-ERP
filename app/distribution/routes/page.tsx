'use client';

import { MainLayout } from '@/components/main-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useERPStore } from '@/lib/store';
import {
  Plus,
  MapPin,
  Truck,
  Clock,
  CheckCircle,
  Edit,
  Eye,
  Calendar,
} from 'lucide-react';
import { format } from 'date-fns';
import { useState } from 'react';
import type { DeliveryRoute } from '@/lib/types';

function RouteForm({ onClose }: { onClose: () => void }) {
  const { addRoute } = useERPStore();
  const [formData, setFormData] = useState<Partial<DeliveryRoute>>({
    routeName: '',
    driver: '',
    vehicle: '',
    date: new Date(),
    stops: [],
    kilometers: 0,
    status: 'planned',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addRoute({
      id: Date.now().toString(),
      ...formData,
      createdAt: new Date(),
    } as DeliveryRoute);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Route Name
          </label>
          <input
            type="text"
            value={formData.routeName || ''}
            onChange={(e) =>
              setFormData({ ...formData, routeName: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            placeholder="e.g., LA-Downtown"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Driver
          </label>
          <input
            type="text"
            value={formData.driver || ''}
            onChange={(e) => setFormData({ ...formData, driver: e.target.value })}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Vehicle
          </label>
          <input
            type="text"
            value={formData.vehicle || ''}
            onChange={(e) =>
              setFormData({ ...formData, vehicle: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            placeholder="e.g., VAN-001"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Date
          </label>
          <input
            type="date"
            value={
              formData.date
                ? format(new Date(formData.date), 'yyyy-MM-dd')
                : ''
            }
            onChange={(e) =>
              setFormData({ ...formData, date: new Date(e.target.value) })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Kilometers
          </label>
          <input
            type="number"
            value={formData.kilometers || ''}
            onChange={(e) =>
              setFormData({
                ...formData,
                kilometers: parseFloat(e.target.value),
              })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-1">
          Status
        </label>
        <select
          value={formData.status || ''}
          onChange={(e) =>
            setFormData({
              ...formData,
              status: e.target.value as any,
            })
          }
          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
        >
          <option value="planned">Planned</option>
          <option value="in-transit">In Transit</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button variant="outline" onClick={onClose} type="button">
          Cancel
        </Button>
        <Button className="bg-primary hover:bg-primary/90">Create Route</Button>
      </div>
    </form>
  );
}

function RouteCard({ route }: { route: DeliveryRoute }) {
  const statusIcons = {
    planned: <Clock className="w-5 h-5 text-yellow-500" />,
    'in-transit': <Truck className="w-5 h-5 text-blue-500" />,
    completed: <CheckCircle className="w-5 h-5 text-green-500" />,
  };

  const statusColors = {
    planned: 'bg-yellow-100 text-yellow-800',
    'in-transit': 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
  };

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            {route.routeName}
          </h3>
          <span
            className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-2 w-fit ${
              statusColors[route.status as keyof typeof statusColors]
            }`}
          >
            {statusIcons[route.status as keyof typeof statusIcons]}
            {route.status.charAt(0).toUpperCase() +
              route.status.slice(1).replace('-', ' ')}
          </span>
        </div>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-accent rounded-lg">
            <Eye className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="p-2 hover:bg-accent rounded-lg">
            <Edit className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Truck className="w-4 h-4" />
          <span>{route.vehicle}</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>{format(new Date(route.date), 'MMM d, yyyy')}</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span>{route.stops.length} stops</span>
        </div>
      </div>

      <div className="border-t border-border pt-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Driver</p>
            <p className="font-medium text-foreground">{route.driver}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Distance</p>
            <p className="font-medium text-foreground">
              {route.kilometers} km
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default function RoutesPage() {
  const routes = useERPStore((state) => state.routes);
  const [showForm, setShowForm] = useState(false);

  const completedRoutes = routes.filter((r) => r.status === 'completed').length;
  const inTransitRoutes = routes.filter((r) => r.status === 'in-transit').length;
  const totalKilometers = routes.reduce((sum, r) => sum + r.kilometers, 0);

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Delivery Routes</h1>
            <p className="text-muted-foreground mt-1">
              Plan and manage delivery routes
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            New Route
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total Routes</p>
                <h3 className="text-3xl font-bold text-foreground mt-2">
                  {routes.length}
                </h3>
              </div>
              <MapPin className="w-12 h-12 text-primary/20" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">In Transit</p>
                <h3 className="text-3xl font-bold text-blue-600 mt-2">
                  {inTransitRoutes}
                </h3>
              </div>
              <Truck className="w-12 h-12 text-blue-500/20" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Completed</p>
                <h3 className="text-3xl font-bold text-green-600 mt-2">
                  {completedRoutes}
                </h3>
              </div>
              <CheckCircle className="w-12 h-12 text-green-500/20" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total Distance</p>
                <h3 className="text-3xl font-bold text-foreground mt-2">
                  {totalKilometers} km
                </h3>
              </div>
              <MapPin className="w-12 h-12 text-primary/20" />
            </div>
          </Card>
        </div>

        {/* Add Form Modal */}
        {showForm && (
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                Create New Route
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>
            <RouteForm onClose={() => setShowForm(false)} />
          </Card>
        )}

        {/* Routes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {routes.length > 0 ? (
            routes.map((route) => <RouteCard key={route.id} route={route} />)
          ) : (
            <Card className="col-span-full p-12 text-center">
              <MapPin className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
              <p className="text-muted-foreground">
                No routes yet. Create one to get started!
              </p>
            </Card>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
