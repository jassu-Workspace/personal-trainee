# Razorpay Integration Guide (MVP)

When you are actually ready to accept real money, here is the absolute minimum you need to do:

## 1. Install Dependencies
```bash
npm install react-native-razorpay
```
*(Note: If you are building for web as well, you'll need the web script approach or a universal package, but `react-native-razorpay` handles the mobile side).*

## 2. Environment Variables
Add your Razorpay Key ID to your `.env` file (you already have this):
```env
EXPO_PUBLIC_RAZORPAY_KEY_ID=rzp_test_12345
```

## 3. The Minimum Integration Code

```javascript
import RazorpayCheckout from 'react-native-razorpay';

export const handlePayment = (amount) => {
  const options = {
    description: 'Premium Subscription',
    image: 'https://your-app.com/logo.png',
    currency: 'INR',
    key: process.env.EXPO_PUBLIC_RAZORPAY_KEY_ID, 
    amount: amount * 100, // Amount in paise
    name: 'Physiq AI',
    prefill: {
      email: 'user@example.com',
      contact: '9999999999',
      name: 'Test User'
    },
    theme: {color: '#53a20e'}
  };

  RazorpayCheckout.open(options).then((data) => {
    // success
    alert(`Success: ${data.razorpay_payment_id}`);
    // TODO: Send payment ID to your Supabase backend to verify and update user status
  }).catch((error) => {
    // handle failure
    alert(`Error: ${error.code} | ${error.description}`);
  });
}
```

## 4. Backend Verification (Supabase)
Never trust the client. Once the payment succeeds on the frontend, send the `razorpay_payment_id`, `razorpay_order_id`, and `razorpay_signature` to a Supabase Edge Function to verify the signature using your Razorpay **Secret Key** before unlocking premium features.
