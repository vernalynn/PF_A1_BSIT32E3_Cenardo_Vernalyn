import React from 'react';
import Header from './Header';
import CartSummary from './CartSummary';
import BillingForm from './BillingForm';
import Footer from './Footer';

const CheckoutPage = () => (
  <div className="container">
    <Header />
    <div className="row">
      <CartSummary />
      <BillingForm />
    </div>
    <Footer />
  </div>
);

export default CheckoutPage;
