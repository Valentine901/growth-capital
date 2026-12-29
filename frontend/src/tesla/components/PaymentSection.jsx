import React from 'react';
import { Gift } from 'lucide-react';
import { PaymentMethod } from './Enum';
import PaymentSuccess from './PaymentSuccess';

const button = 'w-full flex items-center justify-center gap-2 rounded-md px-6 py-3 font-bold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

const PaymentSection = ({
  total, model, paidWith, saving, paymentMethod, onMethodChange, onPurchase,
  onGiftCard, paymentData, copied, onCopy, onRestart,
}) => {
  if (paidWith === 'giftcard') {
    return (
      <PaymentSuccess
        title="Gift card received"
        message="We'll confirm your order once the card has been verified."
        details={[
          { label: 'Model', value: model },
          { label: 'Order total', value: total },
          { label: 'Status', value: 'Awaiting verification' },
        ]}
        actionLabel="Start a new build"
        onAction={onRestart}
      />
    );
  }

  if (paidWith === 'crypto' && paymentData) {
    return (
      <PaymentSuccess
        title="Send your payment"
        message="Send the exact amount below. Your order is confirmed once the transaction is detected."
        details={[
          { label: 'Exact amount', value: `${paymentData.exact_crypto_amount} ${paymentData.crypto_ticker}` },
          {
            label: 'Address',
            value: (
              <>
                <code className="block break-all select-all text-xs">{paymentData.generated_crypto_address}</code>
                <button type="button" onClick={onCopy} className="mt-1 text-blue-800 underline cursor-pointer">
                  {copied ? 'Copied' : 'Copy address'}
                </button>
              </>
            ),
          },
        ]}
        actionLabel="Start a new build"
        onAction={onRestart}
      />
    );
  }

  return (
    <div className="mt-6 space-y-3">
      <label className="block text-sm font-semibold text-gray-700">
        Payment method
        <select
          value={paymentMethod}
          onChange={(e) => onMethodChange(e.target.value)}
          disabled={saving}
          className="mt-1 w-full rounded-md bg-gray-200 px-3 py-3 font-normal disabled:opacity-60"
        >
          <option value="" disabled>Select a payment method</option>
          {Object.values(PaymentMethod).map((method) => (
            <option key={method} value={method}>{method}</option>
          ))}
        </select>
      </label>
      <button type="button" onClick={onPurchase} disabled={saving} className={`${button} bg-blue-800 text-white hover:bg-blue-700`}>
        {saving ? 'Purchase in progress…' : 'Purchase with crypto'}
      </button>
      <button type="button" onClick={onGiftCard} disabled={saving} className={`${button} border border-blue-800 text-blue-800 hover:bg-blue-50`}>
        <Gift size={20} /> Pay with gift card
      </button>
    </div>
  );
};

export default PaymentSection;