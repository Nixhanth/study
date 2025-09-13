const initialState = { count: 0 , todos: []};
export function counterReducer(state = initialState, action) {
    switch (action.type) {
        case "INCREMENT":
            return { ...state,count: state.count + 1 };
        case "DECREMENT":
            return { ...state,count: state.count - 1};
        case "RESET":
            return { ...state,count: 0};
        case 'ADD-TODO':
            return { ...state,todos : [...state.todos , action.payload]};
        case 'DELETE-TODO':
            return { ...state,todos : state.todos.filter((_, index) => index !== action.payload)}
        default:
            return state;
    }
}

export default counterReducer;