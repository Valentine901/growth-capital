import React, { useState, useEffect } from 'react';
import { Gift, X, Upload } from 'lucide-react';
import { APIInvest } from '../../constants/API';

const GiftCardModal = ({
  amount,
  onClose,
  onSuccess,
  endpoint = '/tesla/payment/giftcard/',
  fields = {}, // extra form data, e.g. { booking_id: 7 }
}) => {
  const [code, setCode] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!file) return setPreview(null);
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const close = () => !loading && onClose();

  const handleFileChange = (e) => {
    setFile(e.target.files?.[0] ?? null);
    setError('');
    e.target.value = ''; 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return setError('Upload a photo of your gift card.');

    setLoading(true);
    setError('');
    try {
      const formData = new FormData();
      if (code.trim()) formData.append('code', code.trim());
      formData.append('file', file);
      Object.entries(fields).forEach(([key, value]) => formData.append(key, value));
      await APIInvest.post(endpoint, formData);
      onSuccess();
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(typeof detail === 'string' ? detail : 'Upload failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div onClick={close} className="fixed inset-0 z-50 flex bg-black/50 p-4 overflow-y-auto">
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="giftcard-title"
        className="m-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="giftcard-title" className="text-xl font-bold text-gray-900">Pay with gift card</h2>
            <p className="text-sm text-gray-500">Amount due: <strong className="text-blue-800">{amount}</strong></p>
          </div>
          <button type="button" onClick={close} aria-label="Close" className="text-gray-400 hover:text-gray-700 cursor-pointer">
            <X size={20} />
          </button>
        </div>

        {/* The card itself is the upload area */}
        <div className="relative mt-5">
          <label className="flex aspect-[8/5] flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl bg-linear-to-br from-blue-800 to-sky-500 text-white cursor-pointer focus-within:ring-4 focus-within:ring-blue-200">
            {preview ? (
              <img src={preview} alt="Your gift card" className="h-full w-full object-cover" />
            ) : (
              <>
                <Gift size={56} />
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <Upload size={16} /> Upload a photo of your card
                </span>
              </>
            )}
            <input type="file" accept="image/*" onChange={handleFileChange} className="sr-only" />
          </label>
          {preview && (
            <button type="button" onClick={() => setFile(null)} aria-label="Remove image" className="absolute top-3 right-3 rounded-full bg-black/60 p-1.5 text-white cursor-pointer">
              <X size={16} />
            </button>
          )}
        </div>
        {preview && <p className="mt-2 text-xs text-gray-500">Tap the image to change it.</p>}

        <label className="mt-5 block text-sm font-semibold text-gray-700">
          Gift card code <span className="font-normal text-gray-400">(optional)</span>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter 16-digit code"
            className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 font-normal outline-none focus:border-blue-800"
          />
        </label>

        {error && <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">{error}</p>}

        <button type="submit" disabled={loading} className="mt-6 w-full rounded-md bg-blue-800 py-3 font-bold text-white hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed cursor-pointer">
          {loading ? 'Sending card…' : 'Submit gift card'}
        </button>
      </form>
    </div>
  );
};

export default GiftCardModal;