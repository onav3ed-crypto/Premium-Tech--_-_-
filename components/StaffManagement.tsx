import { Card } from '@/components/ui/card';
import { UserCog } from 'lucide-react';

export function StaffManagement() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Staff Management</h1>
        <p className="text-muted-foreground mt-1">Manage staff accounts and permissions</p>
      </div>

      <Card className="p-12">
        <div className="text-center text-muted-foreground">
          <UserCog className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p className="text-lg mb-2">Staff & Permissions</p>
          <p className="text-sm">Add staff members, assign roles, and manage access control</p>
        </div>
      </Card>
    </div>
  );
}
