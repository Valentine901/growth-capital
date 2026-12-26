import React from 'react'
import { useInvestAuth } from "../../cryptocurrency/context/AuthContext"

const statusStyles = {
  Active: 'bg-emerald-400/10 text-emerald-300',
  Pending: 'bg-amber-300/10 text-amber-300',
}

const Card = ({ className = '', children }) => (
  <section className={`rounded-xl border border-amber-300/10 bg-zinc-900 ${className}`}>
    {children}
  </section>
)

const ReferralLink = ({ link }) => (
  <Card className="p-6">
    <h1 className="text-2xl font-semibold text-zinc-100">Your referrals</h1>
    <p className="mt-1 text-zinc-400">Refer a new investor to earn a commission.</p>

    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
      <p className="min-w-0 flex-1 truncate rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-amber-300">
        {link}
      </p>
      <button
        type="button"
        onClick={() => navigator.clipboard.writeText(link)}
        className="rounded-lg bg-amber-300 px-5 py-3 font-semibold text-zinc-950 transition-colors hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
      >
        Copy link
      </button>
    </div>
  </Card>
)

const StatCard = ({ label, value }) => (
  <Card className="p-5 w-full">
    <p className="text-sm text-zinc-400">{label}</p>
    <p className="mt-2 text-2xl font-semibold text-zinc-100">{value}</p>
  </Card>
)

const ReferralTable = ({ rows }) => (
  <Card className="overflow-x-auto">
    <h2 className="px-6 pt-5 pb-3 text-lg font-semibold text-zinc-100">People you referred</h2>
    <table className="w-full min-w-[32rem] text-left text-sm">
      <thead className="text-zinc-500">
        <tr>
          {['Name', 'Status', 'Commission'].map((heading) => (
            <th key={heading} className="px-6 py-3 font-medium">{heading}</th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-zinc-800 text-zinc-300">
        {rows.length === 0 ? (
          <tr>
            <td colSpan={3} className="px-6 py-4 text-zinc-500">
              No referrals yet.
            </td>
          </tr>
        ) : (
          rows.map((row) => (
            <tr key={row.id}>
              <td className="px-6 py-4 text-zinc-100">{row.name}</td>
              <td className="px-6 py-4">
                <span className={`rounded-full px-3 py-1 text-xs ${statusStyles[row.status]}`}>
                  {row.status}
                </span>
              </td>
              <td className="px-6 py-4">{row.commission}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </Card>
)

const Referral = () => {
  const { userData, totalReferrals, totalCommission, referredUsers } = useInvestAuth()
  const BASE_URL = window.location.origin

  const formattedTotalCommission = Number(totalCommission ?? 0).toFixed(2)

  const stats = [
    { label: 'Total referrals', value: totalReferrals ?? 0 },
    { label: 'Commission earned', value: `$${formattedTotalCommission}` },
  ]

  const formattedReferrals = (Array.isArray(referredUsers) ? referredUsers : []).map((value, index) => {
    const amount = Number(value.commission_amount ?? 0)
    const fullName = `${value.first_name ?? ''} ${value.last_name ?? ''}`.trim()

    return {
      id: value.id ?? `${fullName}-${index}`,
      name: fullName || 'Unnamed user',
      status: amount > 0 ? 'Active' : 'Pending',
      commission: `$${amount.toFixed(2)}`,
    }
  })

  const link = userData?.referral_code
    ? `${BASE_URL}/invest/register?ref=${userData.referral_code}`
    : `${BASE_URL}/invest/register`

  return (
    <div className="w-full min-h-screen">
      <div className="flex w-full max-w-4xl flex-col gap-6 p-4 sm:p-8">
        <ReferralLink link={link} />

        <div className="flex gap-4 w-full">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        <ReferralTable rows={formattedReferrals} />
      </div>
    </div>
  )
}

export default Referral
