import React from 'react';
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Plus,
  ArrowRight,
  Eye,
  BarChart3
} from 'lucide-react';

import { StatCard } from '../components/StatCard';
import { CategoryChart } from '../components/CategoryChart';
import {
  StatusBadge,
  PriorityBadge
} from '../components/StatusBadge';

import { useComplaints } from '../context/ComplaintContext';

export function Dashboard() {
  const {
    complaints,
    metrics,
    setActiveTab,
    setSelectedComplaint
  } = useComplaints();

  const recentComplaints = complaints.slice(0, 5);

  const activeEmergencies = complaints.filter(
    c => c.isEmergency && c.status !== 'Completed'
  );

  return (
    <div className="page-container municipal-dashboard">

      {/* Page Heading */}
      <div className="dashboard-heading">
        <div>
          <h1>Complaint Management Dashboard</h1>

          <p>
            Monitor, classify and manage citizen complaints
            through a centralized municipal system.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setActiveTab('submit')}
        >
          <Plus size={17} />
          Register Complaint
        </button>
      </div>

      {/* Emergency Notification */}
      {activeEmergencies.length > 0 && (
        <div className="dashboard-alert">
          <div className="dashboard-alert-info">
            <AlertTriangle size={22} />

            <div>
              <strong>
                {activeEmergencies.length} Active Emergency
                {activeEmergencies.length > 1 ? ' Alerts' : ' Alert'}
              </strong>

              <p>
                Complaints requiring immediate attention.
              </p>
            </div>
          </div>

          <button
            className="btn btn-danger btn-sm"
            onClick={() => setActiveTab('emergency')}
          >
            View Alerts
          </button>
        </div>
      )}

      {/* Complaint Statistics */}
      <div className="stats-grid">

        <StatCard
          title="Total Complaints"
          value={metrics.totalComplaints}
          subtext="Registered complaints"
          icon={FileText}
          theme="blue"
        />

        <StatCard
          title="Pending"
          value={metrics.toDoCount}
          subtext="Awaiting action"
          icon={Clock}
          theme="amber"
        />

        <StatCard
          title="In Progress"
          value={metrics.inProgressCount}
          subtext="Under investigation"
          icon={Clock}
          theme="blue"
        />

        <StatCard
          title="Resolved"
          value={metrics.completedCount}
          subtext="Completed complaints"
          icon={CheckCircle2}
          theme="emerald"
        />

        <StatCard
          title="Critical Priority"
          value={metrics.criticalCount}
          subtext="High-priority cases"
          icon={AlertTriangle}
          theme="rose"
        />

      </div>

      {/* Category Analytics */}
      <div className="dashboard-section">
        <div className="civic-card-header">
          <div className="civic-card-title">
            <BarChart3 size={20} />
            <span>Complaint Category Analysis</span>
          </div>
        </div>

        <CategoryChart />
      </div>

      {/* Recent Complaints */}
      <div className="civic-card dashboard-section">

        <div className="civic-card-header">
          <div className="civic-card-title">
            <FileText size={20} />
            <span>Recent Complaints</span>
          </div>

          <button
            className="btn btn-outline btn-sm"
            onClick={() => setActiveTab('complaints')}
          >
            View All <ArrowRight size={14} />
          </button>
        </div>

        <div className="table-responsive">
          <table className="civic-table">

            <thead>
              <tr>
                <th>Complaint ID</th>
                <th>Complaint</th>
                <th>Category</th>
                <th>Priority</th>
                <th>Department</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {recentComplaints.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    No complaints registered yet.
                  </td>
                </tr>
              ) : (
                recentComplaints.map(c => (
                  <tr key={c.id}>

                    <td>{c.id}</td>

                    <td>
                      <strong>{c.title}</strong>
                      <div className="table-desc-text">
                        {c.description}
                      </div>
                    </td>

                    <td>{c.category}</td>

                    <td>
                      <PriorityBadge priority={c.priority} />
                    </td>

                    <td>{c.department}</td>

                    <td>
                      <StatusBadge status={c.status} />
                    </td>

                    <td>
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => setSelectedComplaint(c)}
                        aria-label={`View complaint ${c.id}`}
                      >
                        <Eye size={15} />
                      </button>
                    </td>

                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  );
}