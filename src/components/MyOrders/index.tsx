'use client';
import React, { useEffect, useState } from "react";
import SingleOrder from "../Orders/SingleOrder";

const Orders = () => {
  const [orders, setOrders] = useState<any>([]);

  const getStatusText = (status: number) => {
    switch (status) {
      case 1: return 'pending';
      case 2: return 'processing';
      case 3: return 'shipped';
      case 4: return 'delivered';
      case 5: return 'cancelled';
      default: return 'unknown';
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    fetch(`/api/orders`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        // Transform API data to match component expectations
        const transformedOrders = data.map((order: any) => ({
          orderId: order.id.toString(),
          createdAt: new Date(order.created_at).toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          }),
          status: getStatusText(order.order_status),
          total: `$${order.total.toFixed(2)}`,
          title: order.order_items.map((item: any) => item.details?.name || 'Unknown Item').join(', '),
        }));
        setOrders(transformedOrders);
      })
      .catch((err) => {
        console.log(err.message);
      });
  }, []);
  
  return (
    <>
      <div className="w-full overflow-x-auto">
        <div className="min-w-[770px]">
          {/* <!-- order item --> */}
          {orders.length > 0 && (
            <div className="items-center justify-between py-4.5 px-7.5 hidden md:flex ">
              <div className="min-w-[111px]">
                <p className="text-custom-sm text-dark">Order</p>
              </div>
              <div className="min-w-[175px]">
                <p className="text-custom-sm text-dark">Date</p>
              </div>

              <div className="min-w-[128px]">
                <p className="text-custom-sm text-dark">Status</p>
              </div>

              <div className="min-w-[213px]">
                <p className="text-custom-sm text-dark">Title</p>
              </div>

              <div className="min-w-[113px]">
                <p className="text-custom-sm text-dark">Total</p>
              </div>

              <div className="min-w-[113px]">
                <p className="text-custom-sm text-dark">Action</p>
              </div>
            </div>
          )}
          {orders.length > 0 ? (
            orders.map((orderItem, key) => (
              <SingleOrder key={key} orderItem={orderItem} smallView={false} />
            ))
          ) : (
            <p className="py-9.5 px-4 sm:px-7.5 xl:px-10">
              You don&apos;t have any orders!
            </p>
          )}
        </div>

        {orders.length > 0 &&
          orders.map((orderItem, key) => (
            <SingleOrder key={key} orderItem={orderItem} smallView={true} />
          ))}
      </div>
    </>
  );
};

export default Orders;
