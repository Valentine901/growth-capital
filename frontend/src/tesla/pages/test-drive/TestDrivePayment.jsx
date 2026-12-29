import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Gift, Copy, Check } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import GiftCardModal from '../../components/GiftCardModal';
import PaymentSuccess from '../../components/PaymentSuccess';

const STORAGE_KEY = 'payment-data';

const readPayment = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
};

const Row = ({ label, value }) => (
  <div className="flex justify-between gap-4 py-3 text-sm">
    <dt className="text-gray-500">{label}</dt>
    <dd className="font-semibold text-gray-900 text-right">{value || 'N/A'}</dd>
  </div>
);

const Main = () => {
  const [payment, setPayment] = useState(readPayment);
  const [copied, setCopied] = useState(false);
  const { state } = useLocation();
 
  const [isGift, setIsGift] = useState(Boolean(state?.openGift));
  const navigate = useNavigate();

  const address = payment.generated_crypto_address;
  const total = `$${payment.estimated_total ?? '0.00'}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy address:', err);
    }
  };

  const handleGiftSuccess = () => {
    const updated = { ...payment, paid_with: 'giftcard' };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setPayment(updated);
    setIsGift(false);
  };

  return (
    <main className="w-full flex-grow flex justify-center items-center bg-gray-100 px-4 py-16 mt-16">
      <div className="w-full max-w-md">
        {payment.paid_with === 'giftcard' ? (
          <PaymentSuccess
            title="Gift card received"
            message="We'll confirm your test drive once the card has been verified."
            details={[
              { label: 'Vehicle model', value: payment.vehicle_model },
              { label: 'Reservation fee', value: total },
              { label: 'Status', value: 'Awaiting verification' },
            ]}
            actionLabel="Back to home"
            onAction={() => navigate('/')}
          />
        ) : (
          <div className="rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-xl font-bold text-gray-900">Complete your payment</h2>
            <p className="text-sm text-gray-500">
              Amount due: <strong className="text-blue-800">{total}</strong>
            </p>

            {/* Same card shape and gradient as the gift card modal */}
            <div className="mt-5 rounded-2xl bg-linear-to-br from-blue-800 to-sky-500 p-5 text-white">
              <span className="text-sm">Send exactly</span>
              <p className="text-3xl font-extrabold break-all">
                {payment.exact_crypto_amount ?? '0.00'} {payment.crypto_ticker}
              </p>
              <span className="mt-4 block text-sm">To this address</span>
              <code className="block break-all select-all text-xs">{address || 'No address generated'}</code>
            </div>

            <button type="button" onClick={handleCopy} disabled={!address} className="mt-4 w-full flex items-center justify-center gap-2 rounded-md bg-blue-800 py-3 font-bold text-white hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed cursor-pointer">
              {copied ? <Check size={20} /> : <Copy size={20} />}
              {copied ? 'Copied' : 'Copy address'}
            </button>
            <button type="button" onClick={() => setIsGift(true)} className="mt-3 w-full flex items-center justify-center gap-2 rounded-md border border-blue-800 py-3 font-bold text-blue-800 hover:bg-blue-50 cursor-pointer">
              <Gift size={20} /> Pay with gift card
            </button>

            <dl className="mt-5 divide-y divide-gray-100">
              <Row label="Name" value={payment.full_name} />
              <Row label="Vehicle model" value={payment.vehicle_model} />
              <Row label="Payment method" value={payment.crypto_ticker} />
            </dl>

            <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
              Crypto payments are verified automatically once the transaction is detected on the blockchain.
            </p>
          </div>
        )}
      </div>

      {isGift && (
        <GiftCardModal
          amount={total}
          fields={{ booking_id: payment.id }}
          onClose={() => setIsGift(false)}
          onSuccess={handleGiftSuccess}
        />
      )}
    </main>
  );
};

const TestDrivePayment = () => (
  <div className="flex flex-col min-h-screen bg-gray-50">
    <Navbar />
    <Main />
    <Footer />
  </div>
);

export default TestDrivePayment;