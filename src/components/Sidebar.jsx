import React from 'react';
import {
  LayoutDashboard,
  PlusCircle,
  ListTodo,
  BrainCircuit,
  AlertOctagon,
  ShieldCheck
} from 'lucide-react';

import { useComplaints } from '../context/ComplaintContext';

export function Sidebar({ mobileOpen, setMobileOpen }) {
  const {
    activeTab,
    setActiveTab,
    metrics
  } = useComplaints();

  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard
    },
    {
      id: 'submit',
      label: 'Register Complaint',
      icon: PlusCircle
    },
    {
      id: 'complaints',
      label: 'Complaint Management',
      icon: ListTodo,
      badge: metrics.totalComplaints
    },
    {
      id: 'ai-analysis',
      label: 'Complaint Classification',
      icon: BrainCircuit
    },
    {
      id: 'emergency',
      label: 'Emergency Alerts',
      icon: AlertOctagon,
      badge: metrics.emergencyCount || null,
      danger: true
    }
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    setMobileOpen(false);
  };

  return (
    <>
      <aside
        className={`civic-sidebar ${
          mobileOpen ? 'mobile-open' : ''
        }`}
      >

        <div className="sidebar-brand">
          <div className="brand-icon-box">
            <ShieldCheck size={25} />
          </div>

          <div className="brand-text">
            <h1>CivicPulse</h1>
            <p>Municipal Services</p>
          </div>
        </div>

        <nav className="sidebar-nav">

          <div className="nav-section-title">
            MAIN MENU
          </div>

          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                className={`nav-item ${
                  isActive ? 'active' : ''
                }`}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
              >

                <div className="nav-item-content">
                  <Icon size={19} />
                  <span>{item.label}</span>
                </div>

                {item.badge != null && (
                  <span
                    className={`nav-badge ${
                      item.danger ? 'danger' : 'neutral'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}

              </button>
            );
          })}

        </nav>

        <div className="sidebar-footer">
          <div className="system-info">
            <ShieldCheck size={19} />

            <div>
              <strong>CivicPulse System</strong>
              <p>Grievance Management</p>
            </div>
          </div>
        </div>

      </aside>

      <div
        className={`sidebar-overlay ${
          mobileOpen ? 'visible' : ''
        }`}
        onClick={() => setMobileOpen(false)}
      />
    </>
  );
}