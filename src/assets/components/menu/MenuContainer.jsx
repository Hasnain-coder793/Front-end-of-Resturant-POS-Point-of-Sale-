import React, { useState } from 'react';
import { menus } from '../../constants';
import { GrRadialSelected } from 'react-icons/gr';
import { FaShoppingCart } from 'react-icons/fa';

const MenuContainer = () => {
  const [selected, setSelected] = useState(menus[0]);
  
  // ✅ Per-item counts stored in an object
  const [itemCounts, setItemCounts] = useState({});

  const increment = (id) => {
    setItemCounts(prev => ({
      ...prev,
      [id]: Math.min((prev[id] || 0) + 1, 4), // max 4
    }));
  };

  const decrement = (id) => {
    setItemCounts(prev => ({
      ...prev,
      [id]: Math.max((prev[id] || 0) - 1, 0), // min 0
    }));
  };

  return (
    <>
      {/* Menu Category Grid */}
      <div className="grid grid-cols-4 gap-4 px-10 py-4 w-full">
        {menus.map((menu) => (
          <div
            key={menu.id}
            onClick={() => setSelected(menu)}
            className={`flex flex-col items-start justify-center p-4 rounded-lg h-[100px] cursor-pointer transition-all duration-200 ${
              selected.id === menu.id ? 'ring-2 ring-[#f5f5f5]' : ''
            }`}
            style={{ backgroundColor: menu.bgColor }}
          >
            <div className="flex items-center justify-between w-full">
              <h1 className="text-[#f5f5f5] text-lg font-semibold">
                {menu.icon} {menu.name}
              </h1>
              {selected.id === menu.id && (
                <GrRadialSelected className="text-white" size={20} />
              )}
            </div>
            <p className="text-[#ababab] text-sm font-semibold">
              {menu.items.length} items
            </p>
          </div>
        ))}
      </div>

      <hr className="border-[#2a2a2a] border-t-2 mt-4" />

      {/* Selected Menu Items */}
      <div className="grid grid-cols-4 gap-4 px-10 py-4 w-full">
        {selected.items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-start justify-center p-4 rounded-lg h-[170px] cursor-pointer hover:bg-[#2a2a2a] bg-[#1a1a1a] transition-all duration-200"
          >
         <div className='flex items-start justify-between w-full'>
               <h1 className="text-[#f5f5f5] text-lg font-semibold">{item.name}</h1>
           <button className='bg-[#2e4a40] text-[#02ca3a] p-2 rounded-lg cursor-pointer'> <FaShoppingCart size={20} /></button>
         </div>
            <p className="text-[#f5f5f5] text-xl font-bold">
              Rupees {item.price}
            </p>

            {/* ✅ Independent per-item counter */}
            <div className="flex items-center justify-between bg-[#1f1f1f] px-4 py-3 rounded-lg gap-6 mt-3 w-full">
              <button
                onClick={() => decrement(item.id)}
                className="text-yellow-500 text-2xl"
              >
                &minus;
              </button>
              <span className="text-white text-lg">{itemCounts[item.id] || 0}</span>
              <button
                onClick={() => increment(item.id)}
                className="text-yellow-500 text-2xl"
              >
                &#43;
              </button>
            </div>

          </div>
        ))}
      </div>
    </>
  );
};

export default MenuContainer;
