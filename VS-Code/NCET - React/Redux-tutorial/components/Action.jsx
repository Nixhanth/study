export const IncrementAction = () =>({
    type : 'INCREMENT',
})

export const DecrementAction = () =>({
    type : 'DECREMENT',
})  

export const addTodo = (text) => ({
    type: "ADD-TODO",
    payload: text,
});