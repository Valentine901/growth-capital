import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const PaymentSuccess = ({ title, message, details = [], actionLabel, onAction }) => (
  <div role="status" className="mt-6 rounded-2xl border border-green-200 bg-white overflow-hidden">
    <div className="flex flex-col items-center text-center bg-green-50 px-6 py-6">
      <CheckCircle2 size={48} className="text-green-600" aria-hidden="true" />
      <h4 className="mt-3 text-lg font-bold text-gray-900">{title}</h4>
      <p className="mt-1 text-sm text-gray-600 max-w-sm">{message}</p>
    </div>

    {details.length > 0 && (
      <dl className="divide-y divide-gray-100 px-6">
        {details.map(({ label, value }) => (
          <div key={label} className="flex justify-between gap-4 py-3 text-sm">
            <dt className="text-gray-500">{label}</dt>
            <dd className="font-semibold text-gray-900 text-right">{value}</dd>
          </div>
        ))}
      </dl>
    )}

    {onAction && (
      <div className="px-6 pb-6 pt-2">
        <button
          type="button"
          onClick={onAction}
          className="w-full rounded-md bg-blue-800 px-6 py-3 font-bold text-white hover:bg-blue-700 transition-colors cursor-pointer"
        >
          {actionLabel}
        </button>
      </div>
    )}
  </div>
);

export default PaymentSuccess;