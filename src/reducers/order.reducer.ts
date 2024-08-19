import { MenuItem, OrderItem } from "../types";

export type OrderActions =
  | { type: "add-item-order"; payload: { item: MenuItem } }
  | { type: "remove-item-order"; paylod: { id: MenuItem["id"] } }
  | {type: 'set-item-order'; paylod: {value: number}}
  | { type: "place-order" };

export type OrderState = {
  order: OrderItem[];
  tip: number;
};

export const initialState: OrderState = {
  order: [],
  tip: 0,
};

export const orderReducer = ( 
    state: OrderState,
    action: OrderActions
) => {
    if (action.type === 'add-item-order') {
        let updatedOrder: OrderItem[] = [];
        const itemExist = state.order.find(orderItem => orderItem.id === action.payload.item.id)
        if(itemExist) {
            updatedOrder = state.order.map( orderItem => orderItem.id === action.payload.item.id ? 
                {...orderItem, quantity: orderItem.quantity + 1 } : 
                orderItem
            )
        } else {
            const newItem  = {...action.payload.item, quantity: 1}
            updatedOrder = [...state.order, newItem]
        }
        return {
            ...state,
            order: updatedOrder
        }
    }

    if (action.type === 'remove-item-order') {
        const updatedOrder = state.order.filter(item => item.id != action.paylod.id);
        return {
            ...state,
            order: updatedOrder
        }
    }

    if (action.type === 'set-item-order') {
        const updatedOrderItem = action.paylod.value
        return {
            ...state,
            tip: updatedOrderItem
        }
    }
    

    if (action.type === 'place-order') {
        return {
            ...state,
            order: [],
            tip: 0
        }
    }

    return state;
};