import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div class="form-card" id="itqf">
      <div class="left-banner" id="indph"></div>
      <div class="right-form" id="i9kcv">
        <h2 id="ivy39">🍔 Food Order Form</h2>
        <label id="ilpe9">Full Name</label>
        <input type="text" placeholder="Enter your name" id="ia668" />
        <label id="ickcx">Email</label>
        <input type="email" placeholder="Enter your email" id="iaimk" />
        <label id="ieif2">Select Food Items</label>
        <div class="menu-item" id="iy2z5">
          <span id="i2kwv">Burger 🍔 (₹120)</span>
          <input type="number" min="0" value="0" id="ia1pt" />
        </div>
        <div class="menu-item" id="icjf8">
          <span id="i3ghh">Pizza 🍕 (₹250)</span>
          <input type="number" min="0" value="0" id="i87d9" />
        </div>
        <div class="menu-item" id="iwp9i">
          <span id="iyh0w">Pasta 🍝 (₹180)</span>
          <input type="number" min="0" value="0" id="iawbg" />
        </div>
        <div class="menu-item" id="i4u5m">
          <span id="ibyoh">Fried Rice 🍚 (₹150)</span>
          <input type="number" min="0" value="0" id="i9hwo" />
        </div>
        <label id="iuj48">Payment Method</label>
        <select type="text" id="io4ig">
          <option id="i1rn5">Cash on Delivery</option>
          <option id="ihz2v">UPI Payment</option>
          <option id="ilap6">Credit/Debit Card</option>
        </select>
        <button type="button" id="iqqfc">✅ place Order</button>
      </div>
      </div>
  );
}

export default App;
