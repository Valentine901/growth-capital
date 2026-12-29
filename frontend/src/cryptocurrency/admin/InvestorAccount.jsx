
import { useState, useEffect, useCallback } from 'react';
import { APIInvest } from '../../constants/API';
import TransactionCard, { WithdrawalCard } from './InvestorTransactionUpdate';
import WalletUpdateModal from './WalletUpdateModal';
import { getErrorMessage } from '../components/getErrorMessage';

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

const InvestorAccount = ({ investor, wallet, onFetchWallet }) => {
  const [transactions, setTransactions] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [action, setAction] = useState(null); // null | 'increment' | 'decrement'

  const loadHistory = useCallback(async () => {
    setError('');
    try {
      const [t, w] = await Promise.all([
        APIInvest.get(`/transactions/admin-view-user-transactions/${investor.id}`),
        APIInvest.get(`/withdrawals/admin-view-user-withdrawals/${investor.id}`),
      ]);
      setTransactions(t.data);
      setWithdrawals(w.data ?? []);
    } catch (err) {
      setError(getErrorMessage(err, 'Could not load history'));
    } finally {
      setLoading(false);
    }
  }, [investor.id]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleWalletChange = () => {
    onFetchWallet(investor.id);
    loadHistory();
  };

  const isEmpty = transactions.length === 0 && withdrawals.length === 0;

  return (
    <div className="flex w-full flex-col gap-6">
      {action && (
        <WalletUpdateModal action={action} userId={investor.id} onClose={() => setAction(null)} onSuccess={handleWalletChange} />
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-400/20 bg-zinc-950 p-6">
        <div className="flex flex-col gap-1">
          <span>Wallet Balance</span>
          <span className="text-3xl font-bold">{wallet ? money.format(Number(wallet.balance)) : '—'}</span>
        </div>
        <div className="flex gap-4">
          <button type="button" onClick={() => setAction('increment')} className="cursor-pointer rounded-lg bg-green-600 p-3 text-sm hover:bg-green-500">Add Funds</button>
          <button type="button" onClick={() => setAction('decrement')} className="cursor-pointer rounded-lg bg-red-600 p-3 text-sm hover:bg-red-500">Deduct Funds</button>
        </div>
      </div>

      <div className="min-h-[400px] rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
        {error && <p role="alert" className="mb-4 text-center text-red-400">{error}</p>}
        {loading ? (
          <p className="py-12 text-center text-zinc-500">Loading history…</p>
        ) : (
          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {isEmpty && !error && <p className="col-span-full py-12 text-center text-zinc-500">No transactions yet.</p>}
            {transactions.map((t) => <TransactionCard key={`t-${t.id}`} transaction={t} />)}
            {withdrawals.map((w) => <WithdrawalCard key={`w-${w.id}`} withdrawal={w} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default InvestorAccount;