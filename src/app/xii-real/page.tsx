import { Navbar } from '@/components/Navbar';
import { AccessTrainer } from '@/components/AccessTrainer';

export default function XiiRealPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar profile="xii-real" />
      <AccessTrainer profile="xii-real" />
    </div>
  );
}
