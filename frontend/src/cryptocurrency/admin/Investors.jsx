
import { useState, useEffect } from 'react';
import { ChartNoAxesCombined } from 'lucide-react';
import { APIInvest } from '../../constants/API';
import InvestorAccount from './InvestorAccount';
import { getErrorMessage } from '../components/getErrorMessage';

const Investors = () => {
  const [investors, setInvestors] = useState([]);
  const [selected, setSelected] = useState(null); // { investor, wallet }
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [openingId, setOpeningId] = useState(null);

  useEffect(() => {
    APIInvest.get('/investment/users')
      .then((res) => setInvestors(res.data))
      .catch((err) => setError(getErrorMessage(err, 'Could not load investors')))
      .finally(() => setLoading(false));
  }, []);

  const handleViewAccount = async (userId) => {
    setOpeningId(userId);
    setError('');
    try {
      const [investor, wallet] = await Promise.all([
        APIInvest.get(`/investment/user/${userId}`),
        APIInvest.get(`/admin/wallets/${userId}`),
      ]);
      setSelected({ investor: investor.data, wallet: wallet.data });
    } catch (err) {
      setError(getErrorMessage(err, 'Could not open this account'));
    } finally {
      setOpeningId(null);
    }
  };

  const refreshWallet = async (userId) => {
    try {
      const { data } = await APIInvest.get(`/admin/wallets/${userId}`);
      setSelected((prev) => prev && { ...prev, wallet: data });
    } catch (err) {
      setError(getErrorMessage(err, 'Could not refresh the wallet'));
    }
  };

  return (
    <div className="flex min-h-screen w-full justify-center">
      <div className="flex w-full max-w-7xl flex-col gap-6 p-4 sm:p-8">
        <div className="flex items-center gap-4 rounded-2xl border border-amber-400/20 bg-zinc-950 p-6">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-400">
            <ChartNoAxesCombined size={28} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-amber-400">Active Investors</h2>
            <p className="text-sm text-zinc-400">View all investors.</p>
          </div>
        </div>

        {error && <div role="alert" className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-center text-sm text-red-400">{error}</div>}

        {selected ? (
          <>
            <button type="button" onClick={() => { setSelected(null); setError(''); }} className="w-25 cursor-pointer rounded-full bg-zinc-900/70 px-4 py-3 text-gray-500 hover:bg-zinc-900">Prev</button>
            <InvestorAccount investor={selected.investor} wallet={selected.wallet} onFetchWallet={refreshWallet} />
          </>
        ) : (
          <div className="min-h-[400px] w-full rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 sm:p-6">
            {loading ? (
              <p className="py-12 text-center text-zinc-500">Loading active investors…</p>
            ) : (
              <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {investors.length === 0 && !error && <p className="col-span-full py-12 text-center text-zinc-500">No active investors.</p>}
                {investors.map((investor) => (
                  <InvestorCard key={investor.id} investor={investor} onView={handleViewAccount} opening={openingId === investor.id} disabled={openingId !== null} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const FIELDS = [
  ['First Name', 'first_name'],
  ['Last Name', 'last_name'],
  ['Email Address', 'email'],
  ['Phone', 'phone'],
];

const InvestorCard = ({ investor, onView, opening, disabled }) => (
  <div className="mx-auto flex w-full max-w-md flex-col gap-4 rounded-lg border border-amber-300/20 p-4">
    <dl className="flex flex-col gap-4">
      {FIELDS.map(([label, key]) => (
        <div key={key}>
          <dt className="text-sm text-zinc-500">{label}</dt>
          <dd className="break-all">{investor[key] || 'N/A'}</dd>
        </div>
      ))}
    </dl>
    <button type="button" onClick={() => onView(investor.id)} disabled={disabled} className="cursor-pointer rounded-md bg-amber-300 p-3 font-semibold text-black hover:bg-amber-400 disabled:opacity-50">
      {opening ? 'Opening…' : 'View account'}
    </button>
  </div>
);

export default Investors;