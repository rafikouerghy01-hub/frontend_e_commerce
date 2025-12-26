import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { OrderProvider } from "./context/OrderContext";

const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <OrderProvider>
          <AppRoutes />
        </OrderProvider>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
