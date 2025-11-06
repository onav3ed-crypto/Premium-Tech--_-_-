import { Card } from '@/components/ui/card';
import { Tag } from 'lucide-react';

export function LoyaltyProgram() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Loyalty Program</h1>
        <p className="text-muted-foreground mt-1">Manage customer rewards and loyalty tiers</p>
      </div>

      <Card className="p-12">
        <div className="text-center text-muted-foreground">
          <Tag className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p className="text-lg mb-2">Customer Rewards</p>
          <p className="text-sm">Configure loyalty tiers, rewards, and customer benefits</p>
        </div>
      </Card>
    </div>
  );
}
