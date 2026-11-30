import { Navbar } from '@/components/Navbar';
import { AccessTrainer } from '@/components/AccessTrainer';

export default function XiiUmanPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar profile="xii-uman" />
      <AccessTrainer profile="xii-uman" />
    </div>
  );
}
