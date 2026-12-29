
import Link from 'next/link';
import {
  LayoutDashboard,
  FileText,
  Users,
  Settings,
  HelpCircle,
  BriefcaseBusiness
} from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <Link href="/" className="brand">
        <span className="brand-icon">
          <BriefcaseBusiness size={22} />
        </span>
        <span>job<span className="brand-orange">quote</span></span>
      </Link>

      <div className="nav-label">WORKSPACE</div>

      <Link className="nav active" href="/">
        <LayoutDashboard size={19} />
        Dashboard
      </Link>

      <Link className="nav" href="/estimates">
        <FileText size={19} />
        Estimates
      </Link>

      <Link className="nav" href="/customers">
        <Users size={19} />
        Customers
      </Link>

      <div className="nav-label preferences">PREFERENCES</div>

      <Link className="nav" href="/settings">
        <Settings size={19} />
        Settings
      </Link>

      <Link className="nav" href="/help">
        <HelpCircle size={19} />
        Help center
      </Link>

      <div className="side-bottom">
        <div className="side-bottom-line" />
        <strong>Simple estimates.</strong>
        <br />
        Better business.
        <br />
        <span>© 2026 JobQuote</span>
      </div>
    </aside>
  );
}
