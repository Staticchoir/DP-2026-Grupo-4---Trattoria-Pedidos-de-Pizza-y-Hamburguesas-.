import { useEffect, useMemo, useRef, useState } from "react";

import { getBaseProduct } from "./data/products.js";
import { TOPPINGS_BY_TYPE } from "./data/toppings.js";
import { PAYMENT_METHODS, pay } from "./data/payments.js";
import { SIZE_EXTRA, SAUCE_EXTRA } from "./data/pricing.js";
import { ORDER_STATUSES } from "./data/orderStatuses.js";

import {
  accountsStorage,
  sessionStorage_,
  addressStorage,
  orderHistoryStorage,
} from "./utils/storage.js";

import Header from "./components/Layout/Header.jsx";
import Footer from "./components/Layout/Footer.jsx";
import Landing from "./components/Landing/Landing.jsx";
import AccountGate from "./components/Account/AccountGate.jsx";
import Wizard from "./components/Wizard/Wizard.jsx";
import StepProduct from "./components/Wizard/steps/StepProduct.jsx";
import StepToppings from "./components/Wizard/steps/StepToppings.jsx";
import StepAddress from "./components/Wizard/steps/StepAddress.jsx";
import StepPayment from "./components/Wizard/steps/StepPayment.jsx";
import StepReview from "./components/Wizard/steps/StepReview.jsx";
import OrderTracking from "./components/Tracking/OrderTracking.jsx";

const EMPTY_ADDRESS = { street: "", district: "", reference: "", phone: "" };

export default function App() {
  const [view, setView] = useState("landing"); // landing | account | wizard | tracking
  const [account, setAccount] = useState(() => {
    const phone = sessionStorage_.get();
    return phone ? accountsStorage.findByPhone(phone) : null;
  });
  // A dónde volver una vez que el login/registro se completa.
  const [postAuthView, setPostAuthView] = useState("wizard");

  const [type, setType] = useState("pizza");
  const [size, setSize] = useState("Mediano");
  const [base, setBase] = useState("Clásica");
  const [sauce, setSauce] = useState("Ninguna");
  const [toppings, setToppings] = useState([]);
  const [address, setAddress] = useState(() => addressStorage.get() || EMPTY_ADDRESS);
  const [paymentId, setPaymentId] = useState("card");
  const [receipt, setReceipt] = useState(null);
  const [confirmError, setConfirmError] = useState(null);
  const [status, setStatus] = useState(ORDER_STATUSES[0]);

  // Seguimiento del pedido: un temporizador simple que avanza el estado.
  const timerRef = useRef(null);

  const stopOrderProgress = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const startOrderProgress = (stepMs = 4000) => {
    stopOrderProgress();
    timerRef.current = window.setInterval(() => {
      setStatus((current) => {
        const idx = ORDER_STATUSES.indexOf(current);
        if (idx >= ORDER_STATUSES.length - 1) {
          stopOrderProgress();
          return current;
        }
        return ORDER_STATUSES[idx + 1];
      });
    }, stepMs);
  };

  const resetOrderStatus = () => {
    stopOrderProgress();
    setStatus(ORDER_STATUSES[0]);
  };

  useEffect(() => stopOrderProgress, []);

  // Pizza y hamburguesa tienen ingredientes distintos: si el
  // usuario cambia de tipo, los toppings elegidos ya no aplican.
  useEffect(() => {
    setToppings([]);
  }, [type]);

  // SIN PATRÓN: todo el cálculo del producto final (tipo, tamaño,
  // masa, salsa y toppings) se hace aquí mismo, a mano, con if/else
  // y sumas directas. No hay ninguna clase que lo represente.
  const finalProduct = useMemo(() => {
    const base_ = getBaseProduct(type);
    let total = base_.basePrice;
    total += SIZE_EXTRA[size] ?? 0;
    total += sauce === "Ninguna" ? 0 : SAUCE_EXTRA;

    const catalog = TOPPINGS_BY_TYPE[type] ?? {};
    const toppingNames = [];
    toppings.forEach((name) => {
      total += catalog[name] ?? 0;
      toppingNames.push(name);
    });

    let description = `${base_.name} - ${size}, ${base}, salsa ${sauce}`;
    toppingNames.forEach((name) => {
      description += ` + ${name}`;
    });

    return {
      name: base_.name,
      image: base_.image,
      getPrice: () => total,
      getDescription: () => description,
    };
  }, [type, size, base, sauce, toppings]);

  const toggleTopping = (name) => {
    setToppings((prev) =>
      prev.includes(name) ? prev.filter((t) => t !== name) : [...prev, name]
    );
  };

  const startOrder = () => {
    if (account) {
      setView("wizard");
      return;
    }
    setPostAuthView("wizard");
    setView("account");
  };

  const openLogin = () => {
    setPostAuthView("landing");
    setView("account");
  };

  const handleAuthenticated = (data) => {
    sessionStorage_.set(data.phone);
    setAccount(data);
    setAddress((prev) => ({ ...prev, phone: prev.phone || data.phone }));
    setView(postAuthView);
  };

  const handleLogout = () => {
    sessionStorage_.clear();
    setAccount(null);
    // La sesión se cierra, pero la cuenta sigue guardada: el
    // header pasa a mostrar "Iniciar sesión" en vez de desaparecer.
    setView("landing");
  };

  const confirmOrder = () => {
    setConfirmError(null);
    if (!address.street || !address.district) {
      setConfirmError(
        "Necesitamos al menos la dirección y el distrito para poder entregar tu pedido."
      );
      return false;
    }
    try {
      const total = finalProduct.getPrice();
      // SIN PATRÓN: un if/else decide cómo pagar, según lo elegido.
      const paymentResult = pay(paymentId, total);
      const fullReceipt = {
        id: "PED-" + Math.floor(10000 + Math.random() * 90000),
        description: finalProduct.getDescription(),
        total,
        paymentResult,
      };
      setReceipt(fullReceipt);
      addressStorage.set(address);
      orderHistoryStorage.push(fullReceipt);
      resetOrderStatus();
      startOrderProgress(3800);
      setView("tracking");
      return true;
    } catch (e) {
      setConfirmError(e.message);
      return false;
    }
  };

  const resetForNewOrder = () => {
    setToppings([]);
    setReceipt(null);
    resetOrderStatus();
    setView("landing");
  };

  const paymentLabel = useMemo(() => {
    const method = PAYMENT_METHODS.find((m) => m.id === paymentId);
    return method ? method.label : "";
  }, [paymentId]);

  const steps = [
    {
      key: "product",
      label: "Producto",
      title: "Elige tu producto",
      render: () => (
        <StepProduct
          type={type}
          onTypeChange={setType}
          size={size}
          base={base}
          sauce={sauce}
          onSizeChange={setSize}
          onBaseChange={setBase}
          onSauceChange={setSauce}
          product={finalProduct}
        />
      ),
    },
    {
      key: "toppings",
      label: "Ingredientes",
      title: "Agrega ingredientes",
      render: () => (
        <StepToppings
          type={type}
          toppings={toppings}
          onToggle={toggleTopping}
          product={finalProduct}
        />
      ),
    },
    {
      key: "address",
      label: "Entrega",
      title: "¿A dónde lo llevamos?",
      render: () => <StepAddress address={address} onChange={setAddress} />,
    },
    {
      key: "payment",
      label: "Pago",
      title: "Método de pago",
      render: () => (
        <StepPayment
          methods={PAYMENT_METHODS}
          selectedId={paymentId}
          onSelect={setPaymentId}
          product={finalProduct}
        />
      ),
    },
    {
      key: "review",
      label: "Revisión",
      title: "Confirma tu pedido",
      render: () => (
        <StepReview
          product={finalProduct}
          address={address}
          paymentLabel={paymentLabel}
          account={account}
        />
      ),
      canAdvance: confirmOrder,
      error: confirmError,
    },
  ];

  return (
    <div className="app-shell">
      <Header
        account={account}
        onGoHome={() => setView("landing")}
        onLogout={handleLogout}
        onLoginClick={openLogin}
      />

      <main>
        {view === "landing" && <Landing onStart={startOrder} />}

        {view === "account" && (
          <AccountGate
            onAuthenticated={handleAuthenticated}
            onBack={() => setView("landing")}
            initialMode="login"
          />
        )}

        {view === "wizard" && (
          <Wizard steps={steps} onExit={() => setView("landing")} onFinish={() => {}} />
        )}

        {view === "tracking" && receipt && (
          <OrderTracking
            receipt={receipt}
            status={status}
            address={address}
            onNewOrder={resetForNewOrder}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
