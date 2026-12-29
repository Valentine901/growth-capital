
import { useState } from 'react';
import { APIInvest } from '../../constants/API';
import { getErrorMessage } from '../components/getErrorMessage';

const ACTIONS = {
  increment: { title: 'Add funds', path: 'increment-wallet' },
  decrement: { title: 'Deduct funds', path: 'decrement-wallet' },
};

const WalletUpdateModal = ({ action, userId, onClose, onSuccess }) => {
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { title, path } = ACTIONS[action];

  const close = () => !loading && onClose();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const value = Number(amount);
    if (!(value > 0)) return setError('Enter an amount greater than zero.');

    setLoading(true);
    setError('');
    try {
      await APIInvest.put(`/admin/wallets/${path}/${userId}`, { amount: value });
      onSuccess();
      onClose();
    } catch (err) {
      setError(getErrorMessage(err, 'Could not update the wallet'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div onClick={close} className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <form onSubmit={handleSubmit} onClick={(e) => e.stopPropagation()} className="w-full max-w-sm space-y-6 rounded-lg border border-amber-300 bg-black p-6">
        <h3 className="text-lg font-bold text-amber-400">{title}</h3>
        <label className="flex flex-col gap-1">
          <span>Enter amount</span>
          <input type="number" min="0.01" step="0.01" required autoFocus value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="E.g. 50000" className="rounded-lg border border-amber-300/20 p-3" />
        </label>
        {error && <p role="alert" className="font-semibold text-red-500">{error}</p>}
        <div className="flex gap-4">
          <button type="button" onClick={close} className="w-full cursor-pointer rounded-lg bg-gray-200 p-3 text-sm text-black hover:bg-gray-300">Cancel</button>
          <button type="submit" disabled={loading} className="w-full cursor-pointer rounded-lg bg-amber-300 p-3 text-sm text-black disabled:opacity-50">{loading ? 'Saving…' : 'Save'}</button>
        </div>
      </form>
    </div>
  );
};

export default WalletUpdateModal;