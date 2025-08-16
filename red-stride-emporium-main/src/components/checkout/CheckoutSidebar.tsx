
import OrderSummary from "@/components/checkout/OrderSummary";

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  quantity: number;
  size: string;
  addedAt: string;
}

interface CheckoutSidebarProps {
  cartItems: CartItem[];
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
  isProcessing: boolean;
  onPlaceOrder: () => void;
}

export default function CheckoutSidebar({
  cartItems,
  subtotal,
  shippingCost,
  tax,
  total,
  isProcessing,
  onPlaceOrder
}: CheckoutSidebarProps) {
  return (
    <OrderSummary
      cartItems={cartItems}
      subtotal={subtotal}
      shippingCost={shippingCost}
      tax={tax}
      total={total}
      isProcessing={isProcessing}
      onPlaceOrder={onPlaceOrder}
    />
  );
}
