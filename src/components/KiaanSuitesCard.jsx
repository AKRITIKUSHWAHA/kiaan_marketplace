import React from 'react';
import { Layers, Users, Briefcase, CreditCard } from 'lucide-react';

const SUITES = [
  { id: 'erp', label: 'ERP', Icon: Layers },
  { id: 'crm', label: 'CRM', Icon: Users },
  { id: 'hrms', label: 'HRMS', Icon: Briefcase },
  { id: 'pos', label: 'POS', Icon: CreditCard }
];

/**
 * Floating Kiaan Suites Application Launcher Card
 * Layered over the bottom-right corner of the Hero ERP dashboard visual.
 */
export default function KiaanSuitesCard({ onSelectSuite }) {
  return (
    <div className="kiaan-suites-floating-card" aria-label="Kiaan Suites Launcher">
      <div className="kiaan-suites-header">
        <span className="kiaan-suites-dot" aria-hidden="true" />
        <span className="kiaan-suites-title">Kiaan Suites</span>
      </div>

      <div className="kiaan-suites-grid">
        {SUITES.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            className="kiaan-suites-tile"
            onClick={() => onSelectSuite && onSelectSuite(id)}
            title={`Explore ${label} Software`}
          >
            <span className="kiaan-suites-tile-icon" aria-hidden="true">
              <Icon size={16} strokeWidth={1.9} />
            </span>
            <span className="kiaan-suites-tile-label">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
