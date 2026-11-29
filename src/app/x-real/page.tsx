import { Navbar } from '@/components/Navbar';
import { XRealTrainer } from '@/components/XRealTrainer';

export default function XRealPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar profile="x-real" />
      <XRealTrainer />
    </div>
  );
}
