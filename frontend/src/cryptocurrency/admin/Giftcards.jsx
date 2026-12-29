import React from 'react'
import { useInvestAuth } from '../context/AuthContext'
import { Gift } from 'lucide-react';
import GiftCard from './GiftCard';
import { APIInvest } from '../../constants/API';
import { useState, useEffect } from 'react';


const Giftcards = () => {
    const { giftcards, loading, handleFetchGiftcards } = useInvestAuth();

    const handleDeleteGiftcard = async (giftcardId) => {
        try{
            await APIInvest.delete(`/tesla/delete-giftcard/${giftcardId}`);
            handleFetchGiftcards();
        } catch (err) {
            console.log(err.response.data.detail);
        }
    }

    return (
<div className='p-4 md:p-8 flex flex-col w-full min-h-screen items-start bg-black text-gray-100 font-body gap-6'>

      {/* Header Section */}
      <div className='flex flex-col max-w-7xl w-full p-6 bg-zinc-950 border border-amber-400/20 rounded-2xl h-fit shadow-2xl shadow-amber-400/5'>
        <div className='flex items-center gap-4 w-full'>
          <div className='w-14 h-14 bg-amber-400/10 border border-amber-400/30 items-center flex justify-center rounded-xl text-amber-400 shrink-0'>
            <Gift size={28} />
          </div>
          <div className='flex flex-col gap-1'>
            <h2 className='text-xl font-bold text-amber-400 tracking-tight'>Gift Cards</h2>
            <p className='text-sm text-zinc-400 leading-relaxed'>View and manage gift cards</p>
          </div>
        </div>
      </div>

      {/* Loading / Error States Handling */}
      {loading && (
        <div className="text-center w-full py-12 text-zinc-500 font-medium">Loading giftcards...</div>
      )}


      {/* Body Grid Display Layout Section */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl">
          {giftcards.length === 0 ? (
            <div className="col-span-full text-center py-12 bg-zinc-950 border border-zinc-900 rounded-2xl text-zinc-500">
              No active gift card found.
            </div>
          ) : (
            giftcards.map((gift) => (
              <GiftCard key={gift.id} gift={gift} loading={loading} handleDeleteGiftcard={handleDeleteGiftcard} />
            ))
          )}
        </div>
      )}
    </div>
    )
}

export default Giftcards