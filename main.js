const getUser = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id: 1, name: 'Isi' }), 1000);
  });
};
const getOrders = (userId) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve([{ id: 101, item: 'Phone' }, { id: 102, item: 'Laptop' }]), 1000);
  });
};
const getOrderDetails = (orderId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (orderId === 101) {
        resolve("Детали заказа: Цвет черный, 128GB");
      } else {
        reject("Заказ не найден!");
      }
    }, 1000);
  });
};
getUser()
  .then((user) => {
    console.log(`Пользователь: ${user.name} (ID: ${user.id})`);
    return getOrders(user.id);
  })
  .then((orders) => {
    console.log(`Найдено заказов: ${orders.length}`);
    if (orders.length === 0) {
      throw new Error("Список заказов пуст");
    }
    const firstOrderId = orders[0].id;
    return getOrderDetails(firstOrderId);
  })
  .then((details) => {
    console.log('✅ Финальный результат:', details);
  })
  .catch((error) => {
    console.error('❌ Ошибка:', error);
  });