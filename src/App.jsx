import './index.css';
import React from "react";
import { useState, useEffect } from "react";
function App(){

    const [title,setTitle] = React.useState("");
    const [amount,setAmount] = React.useState("");

    const [expenses, setExpenses] = React.useState(()=>{
      const saved = localStorage.getItem("expenses");
      return saved ? JSON.parse(saved) : []
    }
    );

    React.useEffect(()=>{
      localStorage.setItem("expenses",JSON.stringify(expenses));
    },[expenses]);

    const addExpense = () => {
      if(!title || !amount)return;

      const newExpense = {
        id: Date.now(),
        title,
        amount: parseFloat(amount),
      };

      setExpenses([...expenses,newExpense]);

      setTitle("");
      setAmount("");
    }

    const deleteExpense = (id) =>{
      setExpenses(expenses.filter((expense) => expense.id !==id));
    };

    const total  = expenses.reduce(
      (sum, item)  => sum + item.amount, 0
    );       
  return(
  <div className="min-h-screen bg-gray-100 flex item-center justify-center p-6">
    <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-lg">
    <h1 className="text-3xl" font-bold text-center mb-6>
      Expense Tracker
    </h1>
    
    {/* input */}

    <div className="space-y-4 mb-6">
      <input  
      type="text"
      placeholder="Expense Title"
      value={title}
      onChange={(e)=> setTitle(e.target.value)}
      className="w-full border p-3 rounded-x1 outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
  type="number"
  placeholder="Amount"
  value={amount}
  onChange={(e) => setAmount(e.target.value)}
  className="w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
/>
     <button
     onClick={addExpense}
     className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl transition"
     >
     Add Expense
     </button>
    </div>
    {/* total */}
      <div className="bg-gray-50 p-4 rounded-2xl mb-6">
        <h2 className="text-1 font-semibold">
            Total: ETB{total.toFixed(2)}
        </h2>
      </div>
      {/* Expensive List */}
      
      <div className="space-y-3">
        {expenses.length === 0 ?(
          <p className="text-gray-500 text-center">
                No Expenses add yet.
          </p>
        ):(
          expenses.map((expenses)=>(
            <div
            key={expenses.id}
            className="flex items-center justify-between bg-gray-100 p-4 rounded-xl"
            >
              <div>
                <h3 className="font-semibold">
                  {expenses.title}
                </h3>
                <p className="text-gray-600">
                    Brr{expenses.amount}
                </p>
              </div>
              <button
              onClick={() => deleteExpense(expenses.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
              >
              Delete
              </button>

            </div>
          ))
        )}
      </div>
      </div>
    </div>


)

}
export default App;



