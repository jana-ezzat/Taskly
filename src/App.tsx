import { RouterProvider } from "react-router-dom";
import { router } from "./routes/router";
import { AuthProvider } from "./context/AuthProvider";
import { Toaster } from "sonner";


const App = () => {
  return (
    <AuthProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          classNames: {
            icon: "text-[#0047D1]",
          },
        }}
      />
      <RouterProvider router={router} />
    </AuthProvider>
  );
};
export default App;
