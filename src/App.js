
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './App.css';
import { store, StoreContext } from "./app/stores/store";

// react tostify
import { observer } from 'mobx-react-lite';
import { useEffect } from 'react';
import 'react-toastify/dist/ReactToastify.css';
import RealTimeBuilder from './RealTimeBuilder';


export default observer(function App() {

  const queryClient = new QueryClient();

  useEffect(() => {
    const allowedPattern = /^[A-Za-z0-9!@#$%^&*()_+={}[\]:;'\"<>,.?/\\|-]*$/;

    const inputs = document.querySelectorAll('input[type="text"]');

    inputs.forEach(input => {
      input.addEventListener('input', function (e) {
        const currentValue = e.target.value;

        if (!allowedPattern.test(currentValue)) {
          e.target.value = currentValue.slice(0, -1);
        }
      });
    });
  }, [])
  
  return (
    <QueryClientProvider client={queryClient}>
      <StoreContext.Provider value={store}>
        <RealTimeBuilder/>
      </StoreContext.Provider>
    </QueryClientProvider>
  );
})
