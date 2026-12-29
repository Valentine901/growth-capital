

import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GiftCardModal from '../components/GiftCardModal';
import PaymentSection from '../components/PaymentSection';
import premium_electric_sudan from '../../assets/tesla-images/premium_electric_sudan.jpg';
import premium_electric_suv from '../../assets/tesla-images/premium_electric_suv.jpg';
import sports_car_gt from '../../assets/tesla-images/sports_car_gt.jpg';
import { API } from '../../constants/API';
import { useAuth } from '../context/AuthContext';

// 1. DATA
const CONFIG_OPTIONS = {
  models: [
    { id: 'm1', name: 'TESLA NEURALINK V1', price: 23300, image: premium_electric_sudan, description: 'Premium Electric Sedan' },
    { id: 'm2', name: 'TESLA NEURALINK X', price: 28500, image: premium_electric_suv, description: 'Premium Electric SUV' },
    { id: 'm3', name: 'TESLA NEURALINK GT', price: 35000, image: sports_car_gt, description: 'Advanced Futuristic Electric Truck' },
  ],
  exterior_colors: [
    { id: 'c1', name: 'Pearl White Multi Coat', price: 0, hex: '#f5f5f2' },
    { id: 'c2', name: 'Solid Black', price: 1000, hex: '#111111' },
    { id: 'c3', name: 'Deep Blue Metallic', price: 1000, hex: '#1e3a8a' },
    { id: 'c4', name: 'Midnight Silver Metallic', price: 1000, hex: '#9ca3af' },
    { id: 'c5', name: 'Quantum Gray', price: 1500, hex: '#4b5563' },
    { id: 'c6', name: 'Red Multi Coat', price: 2000, hex: '#b91c1c' },
  ],
  interior_colors: [
    { id: 'i1', name: 'All Black', price: 0, title: 'Premium black interior with matte finishes' },
    { id: 'i2', name: 'Black and White', price: 1000, title: 'Premium black and white interior' },
    { id: 'i3', name: 'Premium Tan', price: 1500, title: 'Warm tan interior with premium materials' },
  ],
  wheels: [
    { id: 'w1', name: '19" Aero Wheels', price: 0, title: 'Aerodynamic design for maximum efficiency' },
    { id: 'w2', name: '20" Cyber Wheels', price: 1500, title: 'Performance-oriented design' },
    { id: 'w3', name: '21" Performance Wheels', price: 2500, title: 'Ultimate performance and style' },
    { id: 'w4', name: '22" Turbine Wheels', price: 2500, title: 'Bold turbine design (GT exclusive)', onlyFor: 'm3' },
  ],
  additionalPackages: [
    { id: 'p1', title: 'Premium Interior Package', desc: 'Enhanced materials and finishes', price: 2000 },
    { id: 'p2', title: 'Enhanced Autopilot', desc: 'Advanced driver assistance features', price: 3500 },
    { id: 'p3', title: 'Full Self-Driving Capability', desc: 'Complete autonomous driving features', price: 8000 },
    { id: 'p4', title: 'Cold Weather Package', desc: 'Heated seats, steering wheel, and wipers', price: 1200 },
    { id: 'p5', title: 'Towing Package', desc: 'Enhanced towing capability (X model)', price: 1000, onlyFor: 'm2' },
    { id: 'p6', title: 'Track Package', desc: 'Track-focused upgrades (GT model)', price: 5000, onlyFor: 'm3' },
  ],
};

const STEPS = ['Model', 'Exterior', 'Interior', 'Wheels', 'Packages', 'Summary'];
const LAST_STEP = STEPS.length;
const EMPTY = { model: null, color: null, interior: null, wheel: null, packages: [] };
// Selection that must exist before leaving each of the first four steps
const REQUIRED = [
  ['model', 'Select a vehicle model to continue.'],
  ['color', 'Select an exterior color to continue.'],
  ['interior', 'Select an interior to continue.'],
  ['wheel', 'Select a wheel package to continue.'],
];

const fmt = (n) => `$${n.toLocaleString()}`;
const priceLabel = (price, free = 'Included') => (price === 0 ? free : `+${fmt(price)}`);
const fits = (modelId) => (item) => !item.onlyFor || item.onlyFor === modelId;

// 2. REUSABLE COMPONENTS
const OptionCard = ({ selected, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={selected}
    className={`block w-full text-left p-5 border rounded-xl cursor-pointer transition-all ${selected ? 'border-blue-600 ring-2 ring-blue-100 bg-blue-50/20' : 'border-gray-200 hover:border-blue-800 bg-white'}`}
  >
    {children}
  </button>
);

const StepList = ({ title, children }) => (
  <div className="space-y-4">
    <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
    {children}
  </div>
);

const SummaryRow = ({ label, value }) => (
  <div className="bg-white p-4 rounded-xl border border-gray-100">
    <span className="text-xs font-semibold text-gray-400">{label}</span>
    <div className="text-gray-900 font-medium mt-1">{value}</div>
  </div>
);

// 3. MAIN WORKSPACE
const Main = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [paidWith, setPaidWith] = useState(null); // null | 'giftcard' | 'crypto'
  const [paymentMethod, setPaymentMethod] = useState('');
  const [paymentData, setPaymentData] = useState(null);
  const [copied, setCopied] = useState(false);
  const [isGift, setIsGift] = useState(false);
  const [selections, setSelections] = useState(EMPTY);
  const { model, color, interior, wheel, packages } = selections;

  const { userData } = useAuth();

  const total = [model, color, interior, wheel, ...packages].reduce((sum, item) => sum + (item?.price ?? 0), 0);

  const handleSelect = (type, item) => {
    setError('');
    setSelections((prev) => {
      const next = { ...prev, [type]: item };
      // Changing model can invalidate model-exclusive wheels and packages
      if (type === 'model') {
        if (next.wheel && !fits(item.id)(next.wheel)) next.wheel = null;
        next.packages = next.packages.filter(fits(item.id));
      }
      return next;
    });
  };

  const togglePackage = (pkg) =>
    setSelections((prev) => ({
      ...prev,
      packages: prev.packages.some((p) => p.id === pkg.id)
        ? prev.packages.filter((p) => p.id !== pkg.id)
        : [...prev.packages, pkg],
    }));

  const nextStep = () => {
    const rule = REQUIRED[currentStep - 1];
    if (rule && !selections[rule[0]]) return setError(rule[1]);
    setError('');
    setCurrentStep((prev) => Math.min(prev + 1, LAST_STEP));
  };

  const prevStep = () => {
    setError('');
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const purchaseWithCrypto = async () => {
    if (!paymentMethod) return setError('Select a payment method to continue.');
    setSaving(true);
    setError('');

    if (userData === null) {
      setError("Not authenticated, try sign or create an account");
      setSaving(false);
      return;
    }
    try {
      const response = await API.post('/configure/configure-car', {
        model: model.name,
        exterior_color: color.name,
        interior_color: interior.name,
        wheel: wheel.name,
        packages: packages.map((p) => p.title).join(', ') || 'None',
        estimated_total: total,
        crypto_currency: paymentMethod,
      });
      setPaymentData(response.data);
      localStorage.setItem('Configure-payment-data', JSON.stringify(response.data));
      setPaidWith('crypto');
    } catch (err) {
      console.error('Error saving configuration:', err);
      const detail = err.response?.data?.detail;
      setError(typeof detail === 'string' ? detail : 'Could not complete your purchase. Check your connection and try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleCopy = async () => {
    if (!paymentData?.generated_crypto_address) return;
    try {
      await navigator.clipboard.writeText(paymentData.generated_crypto_address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('Could not copy automatically. Select the address and copy it manually.');
    }
  };

  const restart = () => {
    setSelections(EMPTY);
    setPaidWith(null);
    setPaymentMethod('');
    setPaymentData(null);
    setCopied(false);
    setCurrentStep(1);
    setError('');
  };

  return (
    <div className="flex-grow pt-28 pb-10 px-4 max-w-3xl w-full mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold text-gray-900 tracking-tight my-2">Build Your TESLA NEURALINK</h1>
        <p className="text-gray-500 max-w-xl mx-auto">
          Design your perfect vehicle. Configure model, colors, interior, wheels, and technology packages.
        </p>
        <div className="mt-6 flex gap-4 items-center justify-between border border-blue-800 rounded-lg p-6">
          <div className="text-left">
            <span className="block text-xs text-gray-400 font-semibold">Estimated price</span>
            <h2 className="text-3xl font-extrabold text-blue-800 mt-1">{fmt(total)}</h2>
          </div>
          <span className="text-sm text-gray-500">{model?.name ?? 'No model selected'}</span>
        </div>
        <div className="w-full bg-gray-200 h-1 rounded-full mt-4 overflow-hidden">
          <div className="bg-blue-600 h-full transition-all" style={{ width: `${(currentStep / LAST_STEP) * 100}%` }} />
        </div>
        <p className="text-xs font-medium text-gray-400 mt-2">Step {currentStep} of {LAST_STEP}: {STEPS[currentStep - 1]}</p>
      </div>

      {currentStep === 1 && (
        <StepList title="Select Your Model">
          {CONFIG_OPTIONS.models.map((m) => (
            <OptionCard key={m.id} selected={model?.id === m.id} onClick={() => handleSelect('model', m)}>
              <div className="flex items-center gap-5">
                <img src={m.image} alt={m.name} className="w-44 h-20 object-cover rounded-lg shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-900">{m.name}</h4>
                  <p className="text-xs text-gray-500">{m.description}</p>
                  <p className="text-lg font-bold text-blue-800 mt-2">{fmt(m.price)}</p>
                </div>
              </div>
            </OptionCard>
          ))}
        </StepList>
      )}

      {currentStep === 2 && (
        <StepList title="Select Your Paint Color">
          {CONFIG_OPTIONS.exterior_colors.map((c) => (
            <OptionCard key={c.id} selected={color?.id === c.id} onClick={() => handleSelect('color', c)}>
              <div className="flex items-center gap-4">
                <span className="w-8 h-8 rounded-full border border-gray-300 shrink-0" style={{ backgroundColor: c.hex }} aria-hidden="true" />
                <div>
                  <h4 className="font-bold text-gray-900">{c.name}</h4>
                  <p className="text-sm text-gray-500">{priceLabel(c.price, 'Included in base price')}</p>
                </div>
              </div>
            </OptionCard>
          ))}
        </StepList>
      )}

      {(currentStep === 3 || currentStep === 4) && (
        <StepList title={currentStep === 3 ? 'Select Your Interior' : 'Select Your Wheel Upgrade'}>
          {(currentStep === 3 ? CONFIG_OPTIONS.interior_colors : CONFIG_OPTIONS.wheels.filter(fits(model?.id))).map((item) => {
            const type = currentStep === 3 ? 'interior' : 'wheel';
            return (
              <OptionCard key={item.id} selected={selections[type]?.id === item.id} onClick={() => handleSelect(type, item)}>
                <h4 className="font-bold text-gray-900">{item.name}</h4>
                <p className="text-sm text-gray-500 mt-1">{item.title}</p>
                <p className="text-sm font-semibold text-blue-800 mt-2">{priceLabel(item.price)}</p>
              </OptionCard>
            );
          })}
        </StepList>
      )}

      {currentStep === 5 && (
        <StepList title="Add Packages">
          <p className="text-sm text-gray-500">Optional. Select as many as you like.</p>
          {CONFIG_OPTIONS.additionalPackages.filter(fits(model?.id)).map((pkg) => {
            const checked = packages.some((p) => p.id === pkg.id);
            return (
              <OptionCard key={pkg.id} selected={checked} onClick={() => togglePackage(pkg)}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-gray-900">{pkg.title}</h4>
                    <p className="text-sm text-gray-500 mt-1">{pkg.desc}</p>
                    <p className="text-sm font-semibold text-blue-800 mt-2">+{fmt(pkg.price)}</p>
                  </div>
                  <span className={`h-5 w-5 shrink-0 rounded border text-center text-xs leading-5 text-white ${checked ? 'bg-blue-600 border-blue-600' : 'border-gray-300'}`}>
                    {checked && '✓'}
                  </span>
                </div>
              </OptionCard>
            );
          })}
        </StepList>
      )}

      {currentStep === LAST_STEP && (
        <div className="border border-gray-200 p-6 md:p-8 rounded-2xl bg-gray-50/50 shadow-sm">
          <h3 className="text-xl font-bold text-gray-900 pb-3 border-b border-gray-200 mb-6">Your Configuration Summary</h3>
          <div className="space-y-4">
            <SummaryRow label="Model" value={`${model?.name} (${fmt(model?.price ?? 0)})`} />
            <SummaryRow label="Exterior finish" value={`${color?.name} (${priceLabel(color?.price ?? 0)})`} />
            <SummaryRow label="Interior" value={`${interior?.name} (${priceLabel(interior?.price ?? 0)})`} />
            <SummaryRow label="Wheel package" value={`${wheel?.name} (${priceLabel(wheel?.price ?? 0)})`} />
            <SummaryRow
              label="Additional packages"
              value={packages.length ? packages.map((p) => <p key={p.id}>{p.title} (+{fmt(p.price)})</p>) : 'None selected'}
            />
          </div>
          <div className="border-t border-gray-200 mt-6 pt-6">
            <span className="text-sm font-medium text-gray-500">Final calculated price</span>
            <h2 className="text-3xl font-extrabold text-blue-800">{fmt(total)}</h2>
          </div>
          <PaymentSection
            total={fmt(total)}
            model={model?.name}
            paidWith={paidWith}
            saving={saving}
            paymentMethod={paymentMethod}
            onMethodChange={(value) => { setPaymentMethod(value); setError(''); }}
            onPurchase={purchaseWithCrypto}
            onGiftCard={() => { setError(''); setIsGift(true); }}
            paymentData={paymentData}
            copied={copied}
            onCopy={handleCopy}
            onRestart={restart}
          />
        </div>
      )}

      {isGift && (
        <GiftCardModal
          amount={fmt(total)}
          onClose={() => setIsGift(false)}
          onSuccess={() => { setPaidWith('giftcard'); setError(''); setIsGift(false); }}
        />
      )}

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">{error}</p>
      )}

      <div className="mt-8 flex gap-2 border-t border-gray-100 pt-6">
        {currentStep > 1 && !paidWith && (
          <button type="button" onClick={prevStep} disabled={saving} className="px-5 py-2.5 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium rounded-lg cursor-pointer">
            Back
          </button>
        )}
        {currentStep < LAST_STEP && (
          <button type="button" onClick={nextStep} className="flex-1 px-5 py-2.5 bg-blue-800 hover:bg-blue-700 text-white font-medium rounded-lg cursor-pointer">
            {currentStep === LAST_STEP - 1 ? 'Review Build' : 'Next'}
          </button>
        )}
      </div>
    </div>
  );
};

// 4. PAGE
const Configurator = () => (
  <div className="min-h-screen flex flex-col bg-white">
    <Navbar />
    <Main />
    <Footer />
  </div>
);

export default Configurator;