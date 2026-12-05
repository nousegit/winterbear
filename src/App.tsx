import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { SiteLayout } from "./components/layout/SiteLayout";
import { Home } from "./pages/Home";

const Shop = lazy(() =>
  import("./pages/Shop").then((m) => ({ default: m.Shop }))
);
const ProductDetails = lazy(() =>
  import("./pages/ProductDetails").then((m) => ({ default: m.ProductDetails }))
);
const Wishlist = lazy(() =>
  import("./pages/Wishlist").then((m) => ({ default: m.Wishlist }))
);
const Cart = lazy(() =>
  import("./pages/Cart").then((m) => ({ default: m.Cart }))
);
const Checkout = lazy(() =>
  import("./pages/Checkout").then((m) => ({ default: m.Checkout }))
);
const OrderConfirmation = lazy(() =>
  import("./pages/OrderConfirmation").then((m) => ({
    default: m.OrderConfirmation,
  }))
);

function RouteLoadingFallback() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-20 text-center">
      <p className="m-0 text-xs font-semibold tracking-[0.18em] uppercase text-[#5C574E]">
        Loading...
      </p>
    </div>
  );
}

export default function App() {
  return (
    <SiteLayout>
      <Suspense fallback={<RouteLoadingFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:slug" element={<ProductDetails />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </SiteLayout>
  );
}
