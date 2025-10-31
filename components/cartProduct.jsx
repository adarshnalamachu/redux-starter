'use client'
import React from 'react'
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import { useDispatch } from 'react-redux';
import { incrementQuantity } from '@/redux/slices/cartSlice';

export default function CartProduct({item}) {
     const dispatch = useDispatch();
    function handleInc(item){
      dispatch(incrementQuantity(item.id));
      console.log('adarsh inside handle inc')

    }
  return (
    <div className="flex items-center justify-between border-b border-slate-400  pb-3 font-semibold text-sm mb-4">
              <div className="flex items-center gap-3">
                <Image
                  src={item.image}
                  width={249}
                  height={249}
                  alt="Alt text"
                  className="rounded-xl w-20 h-20"
                />
                <div className="flex flex-col">
                  <h2>{item.title}</h2>
                  <small>Golden</small>
                </div>
              </div>
              <div className=" rounded-xl border border-gray-400 flex gap-3 items-center ">
                <button className="border-r border-gray-400 py-2 px-4">
                  <Minus />
                </button>
                <p className="flex-grow py-2 px-4">{item.quantity}</p>
                <button onClick={() =>handleInc(item)} className="border-l border-gray-400 py-2 px-4">
                  <Plus />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <h4>{item.price}</h4>
                <button>
                  <Trash2 className="text-red-600 w-5 h-5" />
                </button>
              </div>
            </div>
  )
}

