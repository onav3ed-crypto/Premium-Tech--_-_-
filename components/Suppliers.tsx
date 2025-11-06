import { Card } from '@/components/ui/card';
import { FileText } from 'lucide-react';

export function Suppliers() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Suppliers</h1>
        <p className="text-muted-foreground mt-1">Manage supplier information</p>
      </div>

      <Card className="p-12">
        <div className="text-center text-muted-foreground">
          <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p className="text-lg mb-2">Supplier Management</p>
          <p className="text-sm">Track suppliers, manage contacts, and monitor purchase orders</p>
        </div>
      </Card>
    </div>
  );
}
