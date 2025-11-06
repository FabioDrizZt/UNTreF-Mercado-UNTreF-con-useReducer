export const cartReducer = (state, action) => {
  let updatedItem;
  switch (action.type) {
    case 'ADD_TO_CART':
      // Buscar si el producto ya está en el carrito
      const existingItem = state.find(i => i.id === action.payload.id);
      if (existingItem) {
        // Si existe, actualizar el precio y la cantidad
        updatedItem = { ...existingItem, quantity: existingItem.quantity + 1 };
        return state.map(i => i.id === action.payload.id ? updatedItem : i);
      }
      // Si no existe, agregar el producto al carrito
      return [...state, { ...action.payload, quantity: 1 }];
    case 'REMOVE_FROM_CART':
      return state.filter(i => i.id !== action.payload.id);
    case 'CLEAR_CART':
      return [];
    case 'AGREGAR_CANTIDAD':
      updatedItem = { ...action.payload, quantity: action.payload.quantity + 1 };
      return state.map(i => i.id === action.payload.id ? updatedItem : i);
    case 'REMOVER_CANTIDAD':
      // validar que el cantidad no sea 0
      if (action.payload.quantity <= 1) return state;
      updatedItem = { ...action.payload, quantity: action.payload.quantity - 1 };
      return state.map(i => i.id === action.payload.id ? updatedItem : i);
    default:
      return state;
  }
};
