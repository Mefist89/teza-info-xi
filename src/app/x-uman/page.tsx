import { Navbar } from '@/components/Navbar';
import { XUmanTrainer } from '@/components/XUmanTrainer';

export default function XUmanPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar profile="x-uman" />
      <XUmanTrainer />
    </div>
  );
}
