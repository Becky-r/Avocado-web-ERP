'use client';

import { useState } from 'react';
import { MainLayout } from '@/components/main-layout';
import { ProtectedRoute } from '@/components/protected-route';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { Info } from 'lucide-react';

export default function SettingsPage() {
  return (
    <ProtectedRoute>
      <SettingsContent />
    </ProtectedRoute>
  );
}

function SettingsContent() {
  const { toast } = useToast();
  const { user } = useAuth();
  const [userSettings, setUserSettings] = useState({
    username: user?.name || 'User',
    email: user?.email || 'user@example.com',
    theme: 'dark',
    notifications: true,
  });

  const [systemSettings, setSystemSettings] = useState({
    companyName: 'Avocado Corp',
    currency: 'USD',
    taxRate: '15',
    maintenanceMode: false,
  });

  const handleUserSettingsChange = (field: string, value: string | boolean) => {
    setUserSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSystemSettingsChange = (field: string, value: string | boolean) => {
    setSystemSettings(prev => ({ ...prev, [field]: value }));
  };

  const saveUserSettings = () => {
    toast({
      title: 'Success',
      description: 'User settings saved successfully.',
    });
  };

  const saveSystemSettings = () => {
    toast({
      title: 'Success',
      description: 'System settings saved successfully.',
    });
  };

  return (
    <MainLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-2">
            Configure your ERP system settings.
          </p>
        </div>

        {/* User Role Info */}
        {user && (
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              Logged in as <strong>{user.name}</strong> • Role: <strong className="capitalize">{user.role}</strong> • Department: <strong>{user.department}</strong>
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* User Settings */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-6">User Settings</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  value={userSettings.username}
                  onChange={(e) => handleUserSettingsChange('username', e.target.value)}
                  placeholder="Enter username"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={userSettings.email}
                  onChange={(e) => handleUserSettingsChange('email', e.target.value)}
                  placeholder="Enter email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="theme">Theme</Label>
                <Select value={userSettings.theme} onValueChange={(value) => handleUserSettingsChange('theme', value)}>
                  <SelectTrigger id="theme">
                    <SelectValue placeholder="Select theme" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="auto">Auto</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between py-2">
                <Label htmlFor="notifications">Notifications</Label>
                <Switch
                  id="notifications"
                  checked={userSettings.notifications}
                  onCheckedChange={(checked) => handleUserSettingsChange('notifications', checked)}
                />
              </div>

              <Button onClick={saveUserSettings} className="w-full mt-6">
                Save User Settings
              </Button>
            </div>
          </Card>

          {/* System Settings */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-6">System Settings</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="company">Company Name</Label>
                <Input
                  id="company"
                  value={systemSettings.companyName}
                  onChange={(e) => handleSystemSettingsChange('companyName', e.target.value)}
                  placeholder="Enter company name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="currency">Currency</Label>
                <Select value={systemSettings.currency} onValueChange={(value) => handleSystemSettingsChange('currency', value)}>
                  <SelectTrigger id="currency">
                    <SelectValue placeholder="Select currency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD ($)</SelectItem>
                    <SelectItem value="EUR">EUR (€)</SelectItem>
                    <SelectItem value="GBP">GBP (£)</SelectItem>
                    <SelectItem value="JPY">JPY (¥)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tax">Tax Rate (%)</Label>
                <Input
                  id="tax"
                  type="number"
                  value={systemSettings.taxRate}
                  onChange={(e) => handleSystemSettingsChange('taxRate', e.target.value)}
                  placeholder="Enter tax rate"
                />
              </div>

              <div className="flex items-center justify-between py-2">
                <Label htmlFor="maintenance">Maintenance Mode</Label>
                <Switch
                  id="maintenance"
                  checked={systemSettings.maintenanceMode}
                  onCheckedChange={(checked) => handleSystemSettingsChange('maintenanceMode', checked)}
                />
              </div>

              <Button onClick={saveSystemSettings} className="w-full mt-6">
                Save System Settings
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}